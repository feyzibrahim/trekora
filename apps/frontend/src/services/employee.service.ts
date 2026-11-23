import axiosInstance from "@/lib/axios";
import type { IEmployeeOption } from "@/types/employee.types";

export interface ActivateEmployeeResponse {
    message: string;
    inviteLink?: string;
}

export class EmployeeService {
    static async getEmployeeOptions(
        archived = false
    ): Promise<IEmployeeOption[]> {
        const res = await axiosInstance.get<IEmployeeOption[]>(
            "/employee/options",
            {
                params: archived ? { archived: true } : undefined,
            }
        );
        return res.data;
    }

    static async activateUser(
        employeeId: string
    ): Promise<ActivateEmployeeResponse> {
        const res = await axiosInstance.post<ActivateEmployeeResponse>(
            `/employee/${employeeId}/activateUser`,
            {}
        );
        return res.data;
    }
}
