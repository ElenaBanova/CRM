import {orderService} from "@/api-services/order.api";
import PaginationOrders from "@/components/pagination/pagination/PaginationOrders";
import OrdersHeadTable from "@/components/orders-component/orders-component/OrdersHeadTable";
import OrdersBodyTable from "@/components/orders-component/orders-component/OrdersBodyTable";
import "../orders-css/orders.css"
import {SearchParams} from "next/dist/server/request/search-params";
import {authService} from "@/api-services/auth.api";
import MenuSearch from "@/components/menu-search/menu-search/MenuSearch";
import {groupService} from "@/api-services/group.api";
import {IOrderQuery} from "@/interfaces/IOrderQuery";

const OrdersPage = async ({searchParams}: { searchParams: Promise<SearchParams> }) => {
    const clean = (value: string | string[] | undefined) => {
        const text = Array.isArray(value) ? value[0] : value;
        return text?.trim() || undefined;
    };

        const params = await searchParams;
        const page = params.page || '1';
        const order = params.order || '-_id';
        const name = clean(params.name);
        const surname = clean(params.surname);
        const email = clean(params.email);
        const phone = clean(params.phone);
        const age = clean(params.age);
        const course = params.course;
        const course_format = params.course_format;
        const course_type = params.course_type;
        const status = params.status;
        const group = params.group;
        const manager = params.manager;
        const dateFrom = params.dateFrom;
        const dateTo = params.dateTo;

        const query: IOrderQuery = {
            order: `${order}`,
            ...(name && {name: `${name}`}),
            ...(surname && {surname: `${surname}`}),
            ...(email && {email: `${email}`}),
            ...(phone && {phone: `${phone}`}),
            ...(age && {age: `${age}`}),
            ...(course && {course: `${course}`}),
            ...(course_format && {course_format: `${course_format}`}),
            ...(course_type && {course_type: `${course_type}`}),
            ...(status && {status: `${status}`}),
            ...(group && {group: `${group}`}),
            ...(manager && {manager: `${manager}`}),
            ...(dateTo && {dateTo: `${dateTo}`}),
            ...(dateFrom && {dateFrom: `${dateFrom}`}),
        };

    const [{data: orders, totalPages}, {_id}, groups] = await Promise.all([
        orderService.getAll(`${page}`, query),
        authService.meServer(),
        groupService.loadGroups(),
    ]);

        return (
            <div className="orders-page">
                <MenuSearch groups={groups} query={query} userId={_id}/>
                <table className="orders-table">
                    <OrdersHeadTable/>
                    <OrdersBodyTable orders={orders} userId={_id} groups={groups}/>
                </table>
                <PaginationOrders totalPages={totalPages}/>
            </div>
        );
    }
;

export default OrdersPage;
