import Navbar from '../components/Navbar';
import useMatchScreenSize from '../services/screenResize';
import poweredBy from "../assets/imgs/DevelopedBy.svg"
const specialtiesColumn1 = [
    'التصميم الجرافيكي.',
    'التسويق والإدارة التسويقية.',
    'التسويق المدفوع Media Buying.',
    'تصميم واجهات وتجربة المستخدم Ui\\Ux.',
];

const specialtiesColumn2 = [
    'تطوير المواقع | Fron-End | بعدة مستويات.',
    'تطوير المواقع | Back-End | بعدة مستويات.',
    'آمن سيبراني | تخصص جديد وللمبتدئين.',
    'تطوير التطبيقات | بيئة عمل Flutter.',
];

function FinalPage() {
    const BreakH3 = useMatchScreenSize(992);
    const mobileView = useMatchScreenSize(600);
    return (
        <div data-aos="zoom-in" className='relative h-[100vh] min-[2000px]:max-w-[1920px] min-[2000px]:mx-auto'>
            <Navbar />
            <div className='max-[560px]:mt-[3.3dvh] pt-[3.5dvh] flex flex-col items-center justify-center gap-[7.6dvh] md:gap-[9.7dvh]'>
                <div className='flex flex-col justify-center items-center gap-[1.8dvh] min-[560px]:gap-[2.8dvh]'>
                    <h3 dir='rtl' className='text-2xl min-[560px]:text-4xl md:text-5xl font-bold font-tajawal'>مبروك الحسم</h3>
                    <p dir='rtl' className='text-center text-[12px] min-[560px]:text-[28px] xl:text-[32px] max-w-[90%] min-[560px]:min-w-full font-tajawal'>
                       يمكنكم الاستفادة من الخصم خلال الشهر السابع فقط {BreakH3 ? <br /> : " "} ضمن عدة اختصاصات مثل:
                    </p>
                    <div dir='rtl' className='flex flex-col lg:flex-row justify-between items-start text-center font-tajawal min-[1150px]:w-[1050px] gap-[1dvh] min-[560px]:gap-[2dvh] lg:gap-[4dvh] xl:gap-[10%]'>
                        {[specialtiesColumn1, specialtiesColumn2].map((column, colIdx) => (
                            <ul key={colIdx} className='flex flex-col gap-[6px] min-[560px]:gap-[2dvh]'>
                                {column.map((item, i) => (
                                    <li key={i} className='text-[12px] min-[560px]:text-xl xl:text-2xl '>- {item}</li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>

                <div dir='rtl' className='flex flex-col justify-center items-center gap-6 md:gap-[2.5dvh] w-[80%] lg:w-full'>
                    <div className='w-full flex flex-col gap-[5px] min-[560px]:gap-[2dvh]'>
                        <h3 className=' font-bold font-tajawal text-center text-2xl min-[560px]:text-4xl md:text-5xl'>شكراً لثقتكم بنا</h3>
                        <p className='font-tajawal text-[12px] min-[560px]:text-xl md:text-2xl text-center'>لقد تم تسجيل بياناتك وحسمك في قاعدة بياناتنا</p>
                    </div>
                    <p className='font-tajawal text-[12px] min-[560px]:text-[20px] md:text-[24px] text-center leading-[21px] min-[540px]:leading-[40px]'>
                        يمكنكم التواصل مع فريق التدريب {BreakH3 ? " " : <br/>}عبر تطبيق واتس آب على الرقم <span className='font-bold'>00963953666052</span>
                    </p>
                </div>
            </div>
            {!mobileView &&
                <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 w-fit'>
                    <img src={poweredBy} alt="focalx" />
                </div>
            }
        </div>
    );
}

export default FinalPage;
