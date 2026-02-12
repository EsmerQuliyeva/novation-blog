import React  from "react";
import "./AboutArticle.css";
import robot from "../../assets/robot.jpg";
const AboutArticle = () => {
  // const [articles, setArticles] = useState([]);

  // const fetchInfo = async () => {
  //   const articlesInfo = collection(db, "articles");
  //   const articlesSnap = await getDocs(articlesInfo);

  //   const dataArticles = articlesSnap.docs.map((doc) => ({
  //     id: doc.id,
  //     ...doc.data(),
  //   }));
  //   setArticles(dataArticles);
  // };
  // useEffect(() => {
  //   fetchInfo();
  // }, []);

  // if (articles.length === 0) {
  //   return <p>Loading...</p>;
  // }
  // const articleIndex = articles.length - 1;
  // const article = articles[articleIndex];
  return (
    <div className="about-container">
      {/* <h1>Innovasiya</h1> */}
      <div className="about-article-container">
        {/* <div className="about-article-image"> */}
        {/* <img src={robot} alt="novation" className="about-article-img" /> */}
        {/* </div> */}
        <div className="about-article-text">
          {/* <img src={robot} alt="novation" className="about-article-img" /> */}
          <p className="side-paragraph">
            <img src={robot} alt="novation" className="about-article-img" />
            {/* {article.content} */}
            gündəlik tapşırıqları yerinə yetirə bilir.Müasir robotlar insan
            hərəkətlərini təqlid edərək gündəlik tapşırıqları yerinə yetirə
            bilir.Süni intellekt və robototexnika sahəsindəki son yeniliklər
            nəticəsində müasir robotlar insan hərəkətlərini təqlid edərək
            gündəlik tapşırıqları yerinə yetirməyə başlayıblar. Bu texnoloji
            irəliləyişlər robotların təkcə sənaye sahəsində deyil, həm də ev və
            xidmət sektorunda daha geniş istifadə olunmasına şərait yaradır.
            Texnologiyanın sürətli inkişafı nəticəsində müasir robotlar insan
            davranışlarını və hərəkətlərini təqlid edərək müxtəlif gündəlik
            tapşırıqları yerinə yetirə biləcək səviyyəyə çatmışdır. Bu robotlar
            süni intellekt, sensorlar və avtomatlaşdırma texnologiyaları ilə
            təchiz olunur ki, bu da onların ətraf mühiti analiz etməsinə, qərar
            qəbul etməsinə və insan kimi davranmasına imkan verir.Bu robotlar
            süni intellekt, sensorlar və avtomatlaşdırma texnologiyaları ilə
            təchiz olunur ki, bu da onların ətraf mühiti analiz etməsinə imkan
            verir.Artıq bazarda olan bəzi robot modelləri tozsoranlama,
            qab-qacaq yuma, çarpayı toplama və hətta yemək hazırlama kimi işləri
            yerinə yetirə bilir. Bu cihazlar sensorlar və süni intellekt
            texnologiyaları sayəsində ətraf mühiti analiz edir, insan
            hərəkətlərini təqlid edir və uyğun qərarlar verir. Mütəxəssislərin
            fikrincə, yaxın illərdə bu texnologiyalar daha da
            təkmilləşdirilərək, yaşlı və əlil insanların gündəlik həyatını
            asanlaşdıracaq, eyni zamanda xəstəxanalarda və təhsil
            müəssisələrində də geniş istifadə olunacaq. Texnologiya mütəxəssisi
            Elvin Quliyev qeyd edir: “Bu robotlar artıq sadəcə
            proqramlaşdırılmış cihazlar deyil. Onlar müəyyən dərəcədə düşünə,
            öyrənə və şəraitə uyğunlaşa bilirlər. Bu, onları insan əməkdaşlığı
            üçün daha əlverişli edir.” Hazırda bu sahədə çalışan startaplar və
            texnologiya nəhəngləri yeni nəsil robotların hazırlanması üçün
            milyardlarla dollar sərmayə qoyur. Gözlənilir ki, yaxın 10 ildə
            robotların gündəlik həyatımızın ayrılmaz hissəsinə çevrilməsi
            qaçınılmaz olacaq. Əgər bu xəbəri daha spesifik sahəyə yönəltmək
            (məsələn, səhiyyədə robotlar, təhsildə robotlar və s.) və ya şəkilli
            versiyasını hazırlamaq istəsən, məmnuniyyətlə kömək edərəm.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutArticle;
