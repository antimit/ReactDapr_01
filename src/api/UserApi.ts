

import { auth } from '../firebase';
const API_URL = 'http://localhost:5001/api';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; 


const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


export interface UserData {
  uid: string;
  email: string;
  displayName: string;
  name: string;
  photoURL: string | null;
  emailVerified: boolean;
}


const handleApiError = (error: any) => {
  if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
    return 'Unable to connect to the server. Please check your internet connection or try again later.';
  }
  return error.message || 'An unexpected error occurred';
};

export const UserAPI = {
  createUser: async (userData: UserData) => {
    const payload = {
      uid: userData.uid,
      email: userData.email,
      displayName: userData.displayName || userData.name || userData.email?.split('@')[0] || '',
      name: userData.name || userData.displayName || userData.email?.split('@')[0] || '',
      photoURL: userData.photoURL || null,
      emailVerified: userData.emailVerified ?? false
    };


    console.log('Sending user creation payload:', payload);


    let lastError;
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const response = await fetch(`${API_URL}/users`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json();
        console.log(data);


        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));

          if (response.status === 400) {
            const updateResponse = await fetch(`${API_URL}/users/${userData.uid}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(userData),
            });

            if (!updateResponse.ok) {
              const updateErrorData = await updateResponse.json().catch(() => ({}));
              throw new Error(updateErrorData.message || `Server error during fallback update: ${updateResponse.status}`);
            }
            return updateResponse.json();
          }
          throw new Error(errorData.message || `Server error: ${response.status}`);
        }

        return response.json();
      } catch (error: any) {
        console.error(`Attempt ${attempt + 1} failed:`, error);
        lastError = error;

        if (attempt < MAX_RETRIES - 1) {
          await wait(RETRY_DELAY * (attempt + 1));
        }
      }
    }

    throw new Error(handleApiError(lastError));
  },

  
}