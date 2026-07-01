import axios from "axios"
export type UserData = {
    name: string,
    phone: string,
    email: string
};
export type ResultData = {
    result: string;
}

export const sendUserData = async (data : UserData) => {
    try{
        const response = await axios.post("https://wheel-backend.focal-x.com/api/register", data, {withCredentials: true,});
        return response.data;
    }catch (error : any){
        throw error.response?.data || { message: "حدث خطأ في الاتصال بالخادم" };
    }
}

export const sendUserResult = async (
    data: ResultData,
    token?: string | null,
    deviceId?: string | null
  ) => {
    try {
      const response = await axios.post(
        "https://wheel-backend.focal-x.com/api/spin",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}` ,
           "X-Device-ID": deviceId,
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error: any) {
        console.error("Spin API error response:", error.response?.data);
      throw error.response?.data || { message: "حدث خطأ في الاتصال بالخادم" };
    }
  };
  