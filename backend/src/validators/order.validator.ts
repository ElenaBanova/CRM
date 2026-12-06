import joi from "joi";

import { CoursesEnum } from "../enums/courses.enum";
import { FormatCoursesEnum } from "../enums/format-courses.enum";
import { OrderQueryOrderEnum } from "../enums/order-query-order.enum";
import { RegexEnum } from "../enums/regex.enum";
import { StatusOrdersEnum } from "../enums/status-orders.enum";
import { TypeCoursesEnum } from "../enums/type-courses.enum";

export class OrderValidator {
  private static name = joi.string().regex(RegexEnum.NAME);
  private static surname = joi.string().regex(RegexEnum.NAME);
  private static email = joi.string().email();
  private static phone = joi.string().regex(RegexEnum.PHONE_NUMBER);
  private static age = joi.number().min(2).max(100);
  private static course = joi.string().valid(...Object.values(CoursesEnum));
  private static course_format = joi
    .string()
    .valid(...Object.values(FormatCoursesEnum));
  private static course_type = joi
    .string()
    .valid(...Object.values(TypeCoursesEnum));
  private static status = joi
    .string()
    .valid(...Object.values(StatusOrdersEnum));
  private static sum = joi.number().min(0).max(500000);
  private static already_paid = joi.number().min(0).max(500000);
  private static utm = joi.string();
  private static msg = joi.string().max(30);

  public static create = joi.object({
    name: this.name.required(),
    surname: this.surname,
    email: this.email,
    phone: this.phone.required(),
    age: this.age,
    course: this.course,
    course_format: this.course_format,
    course_type: this.course_type,
    sum: this.sum,
    already_paid: this.already_paid,
    utm: this.utm,
    msg: this.msg,
    status: this.status,
  });

  public static update = joi.object({
    name: this.name.trim().allow(""),
    surname: this.surname.trim().allow(""),
    email: this.email.trim().allow(""),
    phone: this.phone.trim().allow(""),
    age: this.age.allow(""),
    course: this.course.allow(null),
    course_format: this.course_format.allow(null),
    course_type: this.course_type.allow(null),
    sum: this.sum.allow(""),
    already_paid: this.already_paid.allow(""),
    status: this.status.allow(null),
    group: joi
      .string()
      .trim()
      .pattern(/^[0-9a-fA-F]{24}$/)
      .messages({
        "string.pattern.base": "Invalid group: must be a 24-character hex id",
      })
      .allow(null),
  });

  public static query = joi.object({
    pageSize: joi.number().integer().min(1).default(25),
    page: joi.number().integer().min(1).default(1),
    name: joi.string().trim().allow(""),
    surname: joi.string().trim().allow(""),
    email: joi.string().trim().allow(""),
    phone: joi.string().trim().allow(""),
    age: joi.number(),
    course: this.course,
    course_format: this.course_format,
    course_type: this.course_type,
    status: this.status,
    group: joi.string().trim().allow(""),
    manager: joi
      .string()
      .trim()
      .pattern(/^[0-9a-fA-F]{24}$/)
      .messages({
        "string.pattern.base": "Invalid manager: must be a 24-character hex id",
      }),
    order: joi
      .string()
      .valid(
        ...Object.values(OrderQueryOrderEnum),
        ...Object.values(OrderQueryOrderEnum).map((item) => `-${item}`),
      ),
    dateFrom: joi.string().isoDate().allow(""),
    dateTo: joi.string().isoDate().allow(""),
  });

  public static queryExcel = joi.object({
    name: joi.string().trim().allow(""),
    surname: joi.string().trim().allow(""),
    email: joi.string().trim().allow(""),
    phone: joi.string().trim().allow(""),
    age: joi.number(),
    course: this.course,
    course_format: this.course_format,
    course_type: this.course_type,
    status: this.status,
    group: joi.string().trim().allow(""),
    manager: joi
      .string()
      .trim()
      .pattern(/^[0-9a-fA-F]{24}$/)
      .messages({
        "string.pattern.base": "Invalid manager: must be a 24-character hex id",
      }),
    order: joi
      .string()
      .valid(
        ...Object.values(OrderQueryOrderEnum),
        ...Object.values(OrderQueryOrderEnum).map((item) => `-${item}`),
      ),
    dateFrom: joi.string().isoDate().allow(""),
    dateTo: joi.string().isoDate().allow(""),
  });
}
