"use server"

import {orderValidatorSchema} from "@/validators/order.validator";
import {axiosServer} from "@/api-services/api.services";
import {urls} from "@/constants/urls";
import {IOrderPromise} from "@/interfaces/IOrder";
import {IOrderUpdate} from "@/interfaces/IOrderUpdate";
import {isRedirectError} from "@/utils/isRedirectError";
import {AxiosError} from "axios";

type OrderFormFields = 'group' | 'name' | 'surname' | 'email' | 'phone' |
    'age' | 'status' | 'sum' | 'already_paid' |
    'course' | 'course_format' | 'course_type';

const orderEdit = async (prevState: unknown, formData: FormData) => {
    const id = formData.get('id') as string;

    const getStr = (key: string): string | null => {
        const value = formData.get(key);
        return typeof value === 'string' ? value : null;
    };

    const data: Record<OrderFormFields, string | null> = {
        group: getStr('group') || null,
        name: getStr('name'),
        surname: getStr('surname'),
        email: getStr('email'),
        phone: getStr('phone'),
        age: getStr('age'),
        status: getStr('status') || null,
        sum: getStr('sum'),
        already_paid: getStr('already_paid'),
        course: getStr('course') || null,
        course_format: getStr('course_format') || null,
        course_type: getStr('course_type') || null,
    }

    const initial: Partial<Record<OrderFormFields, unknown>> = JSON.parse(
        (formData.get('initial') as string) || '{}'
    );

    const dropdownFields = ['group', 'status', 'course', 'course_format', 'course_type'];

    const norm = (key: string, v: unknown) => {
        const text = v == null ? '' : String(v).trim();
        return dropdownFields.includes(key) ? text.toLowerCase() : text;
    };

    const changed = Object.fromEntries(
        Object.entries(data).filter(([key, value]) =>
            norm(key, value) !== norm(key, initial[key as OrderFormFields]))
    ) as Partial<typeof data>;

    if (Object.keys(changed).length === 0) {
        return {success: true};
    }

    const cleanedData: IOrderUpdate = Object.fromEntries(
        Object.entries(changed).filter(([_, value]) => {
            return value !== '' && value != null;
        })
    );

    const {error} = orderValidatorSchema.validate(cleanedData, {
        abortEarly: false,
        allowUnknown: true
    });

    if (error) {
        const errorsByField: Record<string, string> = {};

        error.details.forEach((err) => {
            const path = err.path[0] as OrderFormFields;
            if (data[path] !== undefined && data[path] !== '') {
                errorsByField[path] = err.message;
            }
        });

        return {errors: errorsByField, values: data, success: false};
    }

    try {
        await axiosServer.patch<IOrderPromise>(urls.orders + "/" + id, changed)
        return {success: true}
    } catch (e) {
        if (isRedirectError(e)) throw e;

        const status = (e as AxiosError).response?.status;

        if (!status || status >= 500) {
            return {
                error: "Server error. Please try again later or contact the administrator.",
                values: data,
                success: false,
            };
        }

        if (status === 403) {
            return { error: "You don't have permission to edit this order. It is assigned to another manager.", values: data, success: false };
        }

        return {error: 'Unable to save changes, data entered incorrectly.', values: data, success: false};
    }
}

export default orderEdit;