import { getExpenses } from './../api/tasks';
import { useCallback, useState } from "react";

export const useExpense = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getExpenses = useCallback(async (filters?:ExpenseFilters) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiClient.getExpenses(filters);
            return response.data;
        } catch(err:any) {
            setError(err.message || 'Error al obtener el gasto');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const createExpense = useCallback(async (expenseData:CreateExpenseData) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiClient.createExpenses(expenseData);
            return response.data;
        } catch(err:any) {
            setError(err.message || 'Error al crear gasto');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateExpense = useCallback(async (id:number, expenseData:UpdateExpenseData) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiClient.updateExpenses(id, expenseData);
            return response.data;
        } catch(err:any) {
            setError(err.message || 'Error al actualizar gasto');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteExpense = useCallback(async (id:number) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiClient.deleteExpenses(id);
            return response.data;
        } catch(err:any) {
            setError(err.message || 'Error al actualizar gasto');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        getExpenses,
    };
};