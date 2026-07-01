import { useState } from 'react';
import Input from './input';
import CustomButton from './CustomButton';
import { useNavigate } from 'react-router-dom';
import { sendUserData, type UserData } from '../services/api';
import Notification from './Notification';
import useMatchScreenSize from '../services/screenResize';


function Form() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [notification, setNotification] = useState<string | null>(null);
    const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
    const [loading, setLoading] = useState(false);
    const BreakParagraph = useMatchScreenSize(992);

    const showNotification = (msg: string) => {
        setNotification(msg);
    };

    const validate = () => {
        const newErrors: typeof errors = {};

        const trimmedName = name.trim();

        if (!trimmedName) {
            newErrors.name = "الاسم مطلوب.";
          } else if (/\d/.test(trimmedName)) {
            newErrors.name = "الاسم يجب أن لا يحتوي على أرقام.";
          } else if (/[^ \p{L}]/u.test(trimmedName)) {
            newErrors.name = "الاسم يجب أن يكون مكونًا من أحرف فقط.";
          } else if (!/^[\u0600-\u06FF\s]+$/.test(trimmedName)) {
            newErrors.name = "الاسم يجب أن يكون باللغة العربية حصراً.";
          } else if (trimmedName.split(/\s+/).length < 3) {
            newErrors.name = "الرجاء إدخال الاسم الثلاثي كاملاً.";
          } else if (trimmedName.length > 255) {
            newErrors.name = "الاسم يجب ألا يتجاوز 255 حرفًا.";
          }
          
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            newErrors.email = "البريد الإلكتروني مطلوب.";
        } else if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
            newErrors.email = "صيغة البريد الإلكتروني غير صحيحة.";
        } else if (trimmedEmail.length > 255) {
            newErrors.email = "البريد الإلكتروني يجب ألا يتجاوز 255 حرفًا.";
        }

        const trimmedPhone = phone.trim();
        const phoneRegex = /^\+?[0-9\s\-\(\)]{8,30}$/;
        if (!trimmedPhone) {
            newErrors.phone = "رقم الهاتف مطلوب.";
        } else if (!phoneRegex.test(trimmedPhone)) {
            newErrors.phone = "صيغة رقم الهاتف غير صحيحة (ex: +963 xxx xxx xxx).";
        } else if (trimmedPhone.length > 30) {
            newErrors.phone = "رقم الهاتف يجب ألا يتجاوز 30 حرفًا.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        const payload: UserData = { name, email, phone };
        try {
            const response = await sendUserData(payload);
            if (response.session_token) {
                localStorage.setItem("token", response.session_token);
                navigate('/spin');
            }
        } catch (error: any) {
            const rawMessage = error?.message || "";

            if (rawMessage.includes("Duplicate entry")) {
                if (rawMessage.includes("users_email_unique")) {
                    setErrors((prev) => ({
                        ...prev,
                        email: "البريد الإلكتروني مستخدم مسبقًا.",
                    }));
                } else if (rawMessage.includes("users_phone_unique")) {
                    setErrors((prev) => ({
                        ...prev,
                        phone: "رقم الهاتف مستخدم مسبقًا.",
                    }));
                } else {
                    showNotification("بياناتك مستخدمة سابقًا.");
                }
            } else {
                showNotification("لقد قمت بتجربة حظك معنا في وقت سابق.");
            }
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = "w-[277px] min-[560px]:w-[300px] md:w-[465px] text-[10px] min-[400px]:text-lg md:text-xl font-tajawal text-base text-dark font-light bg-transparent text-right focus:outline-none focus:border-orange-500 placeholder-gray-400 disabled:opacity-50 pb-[5px]";
    return (
        <>
            {notification && (
                <Notification message={notification} onClose={() => setNotification(null)} />
            )}
            <div className='flex justify-center items-center flex-col gap-[5dvh]  max-[560px]:justify-start md:gap-[6dvh] pt-[7.5dvh] max-w-[90%] md:max-w-[80%] lg:max-w-[989px] mx-auto'>
                <div className='flex flex-col justify-center items-center font-tajawal'>
                    <h3 dir='rtl' className='text-2xl min-[400px]:text-3xl min-[560px]:text-[clamp(3.5dvh,5.5vh,3rem)] font-bold text-center leading-16'>حظك معنا لتدريب دفعة V.11</h3>
                    <p dir='rtl' className='text-center text-[12px] min-[400px]:text-[20px] min-[560px]:text-[clamp(1rem,4dvh,2rem)] leading-[21px] min-[400px]:leading-10 min-[560px]:leading-14'>
                        لتجنب محاولات الغش ولتسجيل بياناتكم لدينا وتسهيل عملية التسجيل لاحقاً
                        {BreakParagraph ? <br /> : ' '}
                        نرجو منكم تعبئة البيانات التالية بدقة
                    </p>
                </div>
                <form onSubmit={handleSubmit} className='flex flex-col gap-[4dvh] md:gap-[5.5dvh] items-center '>

                    <div className='relative flex flex-col items-center w-[277px] mim-[540px]:w-full max-w-[465px]'>
                        <Input
                            type="text"
                            placeholder="( باللغة العربية ) الاسم الثلاثي"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={inputStyle}
                        />
                        {errors.name && (
                            <p dir='rtl' className="absolute bottom-[-20px] text-red-500 font-tajawal text-[10px] md:text-sm  max-[560px]:w-[277px] min-[540px]:w-full min-[768px]:w-[465px] text-start">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className='relative flex flex-col items-center w-[277px] mim-[540px]:w-full max-w-[465px]'>
                        <Input
                            type="tel"
                            placeholder="رقم الهاتف ( نداء البلد )، يُفضل واتس آب"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            style={inputStyle}
                        />
                        {errors.phone && <p dir='rtl' className="absolute bottom-[-20px] text-red-500 text-[10px] md:text-sm  max-[560px]:w-[277px] min-[540px]:w-full min-[768px]:w-[465px] text-start font-tajawal">{errors.phone}</p>}
                    </div>

                    <div className='relative flex flex-col items-center w-[277px] mim-[540px]:w-full max-w-[465px]'>
                        <Input
                            type="email"
                            placeholder="البريد الإلكتروني"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={inputStyle}
                        />
                        {errors.email && <p dir='rtl' className="absolute bottom-[-20px] text-red-500 text-[10px] md:text-sm  max-[560px]:w-[277px] min-[540px]:w-full min-[768px]:w-[465px] text-start font-tajawal">{errors.email}</p>}
                    </div>

                    <CustomButton
                        label={loading ? 'جاري الإرسال...' : 'متابعة'} 
                        type='submit'
                        disabled={loading}
                        className={`min-h-[6.5dvh] w-[277px] min-[560px]:300px md:w-[465px] text-[20px] min-[540px]:text-3xl md:text-[32px] transition-opacity duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    />
                </form>
            </div>
        </>
    );
}

export default Form;
