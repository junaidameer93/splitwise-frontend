import Api from "../api/apiService.js";

export class expenseServiceClass {

    async addExpense (data) {
        const { group, amount, description, paidBy, splitAmong } = data;
       
        try {
            const response = await Api.post('/expenses/add-expense', {group, amount, description, paidBy, splitAmong})
            console.log("response", response)
            if(response.status === 200){
                return response;
            }else{  
                throw new Error('Failed to add member to group');
            }

        } catch (error) {   
            const message = error.response?.data?.message || 'Something went wrong';
            throw new Error(message); 
        }
    }

    async getGroupExpenseSummary (groupId) {
        try {
            const response = await Api.get(`/expenses/summary/` + groupId)
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to get group expense summary');
            }

        } catch (error) {   
            console.error('Error getting group expense summary:', error);
            throw error;
        }
    }


}

const expenseService = new expenseServiceClass();

export default expenseService;