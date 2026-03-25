import { apiClient } from "../api/apiClient";

import jest from "jest-mock";

export const mockGetProducts = (data: unknown) => {
  jest.spyOn(apiClient, "getProducts" as any).mockResolvedValue(data);
};