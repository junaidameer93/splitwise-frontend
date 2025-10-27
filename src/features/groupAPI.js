import Api from "../api/apiService.js";

export class groupServiceClass {

    async addMemberToGroup (groupId, memberId) {
        console.log("groupId", groupId)
        console.log("memberId", memberId)
        try {
            const response = await Api.post('/groups/add-member', {groupId, memberId})
            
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

    async getAllGroups () {
        try {
            const response = await Api.get('/groups/')
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to get all groups');
            }

        } catch (error) {   
            console.error('Error getting all groups:', error);
            throw error;
        }
    }
    async createGroup (name, description) {
        try {
            const response = await Api.post('/groups/create-group', {name, description})
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to create group');
            }

        } catch (error) {   
            const message = error.response?.data?.message || 'Something went wrong';
            throw new Error(message); 
        }
    }

    async getUserGroups (memberId) {
        try {
            const response = await Api.get(`/groups/member/${memberId}`)
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to get user groups');
            }

        } catch (error) {   
            const message = error.response?.data?.message || 'Something went wrong';
            throw new Error(message); 
        }
    }

    async leaveGroup (groupId) {
        try {
            const response = await Api.post('/groups/leave-group', {groupId})
            if(response.status === 200){
                return response.data;
            }else{
                throw new Error('Failed to leave group');
            }

        } catch (error) {   
            const message = error.response?.data?.message || 'Something went wrong';
            throw new Error(message); 
        }
    }


}

const groupService = new groupServiceClass();

export default groupService;