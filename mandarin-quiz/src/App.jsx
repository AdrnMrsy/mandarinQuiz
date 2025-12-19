import React, { useState, useMemo, useRef } from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  RefreshCw, 
  Trophy, 
  Home, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Keyboard,
  ArrowRightLeft,
  List,
  Filter
} from 'lucide-react';

// COMPLETE VOCABULARY LIST (120+ Items)
// De-duplicated and normalized
const VOCABULARY = [
  // --- NOUNS & GENERAL ---
  { cn: "牛奶", py: "niúnǎi", en: "milk", cat: "Food" },
  { cn: "米饭", py: "mǐfàn", en: "cooked rice", cat: "Food" },
  { cn: "面条", py: "miàntiáo", en: "noodles", cat: "Food" },
  { cn: "面包", py: "miànbāo", en: "bread", cat: "Food" },
  { cn: "包子", py: "bāozi", en: "steamed bun", cat: "Food" },
  { cn: "蔬菜", py: "shūcài", en: "vegetable", cat: "Food" },
  { cn: "汤", py: "tāng", en: "soup", cat: "Food" },
  { cn: "肉", py: "ròu", en: "meat", cat: "Food" },
  { cn: "鸡蛋", py: "jīdàn", en: "egg", cat: "Food" },
  { cn: "海鲜", py: "hǎixiān", en: "seafood", cat: "Food" },
  { cn: "茶", py: "chá", en: "tea", cat: "Food" },
  { cn: "水", py: "shuǐ", en: "water", cat: "Food" },
  
  // Fruits
  { cn: "水果", py: "shuǐguǒ", en: "fruit", cat: "Fruit" },
  { cn: "苹果", py: "píngguǒ", en: "apple", cat: "Fruit" },
  { cn: "香蕉", py: "xiāngjiāo", en: "banana", cat: "Fruit" },
  { cn: "芒果", py: "mángguǒ", en: "mango", cat: "Fruit" },
  { cn: "橙子", py: "chéngzi", en: "orange", cat: "Fruit" },
  { cn: "西瓜", py: "xīguā", en: "watermelon", cat: "Fruit" },
  { cn: "梨", py: "lí", en: "pear", cat: "Fruit" },
  { cn: "葡萄", py: "pútáo", en: "grape", cat: "Fruit" },
  { cn: "菠萝", py: "bōluó", en: "pineapple", cat: "Fruit" },
  { cn: "木瓜", py: "mùguā", en: "papaya", cat: "Fruit" },
  { cn: "草莓", py: "cǎoméi", en: "strawberry", cat: "Fruit" },

  // People & Family
  { cn: "家", py: "jiā", en: "home; family", cat: "People" },
  { cn: "爸爸", py: "bàba", en: "father; dad", cat: "People" },
  { cn: "妈妈", py: "māma", en: "mother; mom", cat: "People" },
  { cn: "哥哥", py: "gēge", en: "older brother", cat: "People" },
  { cn: "姐姐", py: "jiějie", en: "older sister", cat: "People" },
  { cn: "弟弟", py: "dìdi", en: "younger brother", cat: "People" },
  { cn: "妹妹", py: "mèimei", en: "younger sister", cat: "People" },
  { cn: "老师", py: "lǎoshī", en: "teacher", cat: "People" },
  { cn: "学生", py: "xuésheng", en: "student", cat: "People" },
  { cn: "同学", py: "tóngxué", en: "classmate", cat: "People" },
  { cn: "朋友", py: "péngyou", en: "friend", cat: "People" },
  { cn: "医生", py: "yīshēng", en: "doctor", cat: "People" },
  { cn: "中国人", py: "Zhōngguórén", en: "Chinese person", cat: "People" },

  // Body Parts
  { cn: "手", py: "shǒu", en: "hand", cat: "Body" },
  { cn: "口", py: "kǒu", en: "mouth", cat: "Body" },
  { cn: "眼睛", py: "yǎnjīng", en: "eye", cat: "Body" },
  { cn: "头发", py: "tóufa", en: "hair", cat: "Body" },
  { cn: "耳朵", py: "ěrduo", en: "ear", cat: "Body" },
  { cn: "鼻子", py: "bízi", en: "nose", cat: "Body" },
  { cn: "个子", py: "gèzi", en: "height", cat: "Body" },
  { cn: "脚", py: "jiǎo", en: "foot", cat: "Body" },

  // Animals
  { cn: "猫", py: "māo", en: "cat", cat: "Animal" },
  { cn: "狗", py: "gǒu", en: "dog", cat: "Animal" },
  { cn: "鸟", py: "niǎo", en: "bird", cat: "Animal" },
  { cn: "鱼", py: "yú", en: "fish", cat: "Animal" },
  { cn: "熊猫", py: "xióngmāo", en: "panda", cat: "Animal" },

  // Places & Objects
  { cn: "学校", py: "xuéxiào", en: "school", cat: "Place/Obj" },
  { cn: "商店", py: "shāngdiàn", en: "shop; store", cat: "Place/Obj" },
  { cn: "房间", py: "fángjiān", en: "room", cat: "Place/Obj" },
  { cn: "医院", py: "yīyuàn", en: "hospital", cat: "Place/Obj" },
  { cn: "北京", py: "Běijīng", en: "Beijing", cat: "Place/Obj" },
  { cn: "铅笔", py: "qiānbǐ", en: "pencil", cat: "Place/Obj" },
  { cn: "书包", py: "shūbāo", en: "schoolbag", cat: "Place/Obj" },
  { cn: "桌子", py: "zhuōzi", en: "desk", cat: "Place/Obj" },
  { cn: "椅子", py: "yǐzi", en: "chair", cat: "Place/Obj" },
  { cn: "电视", py: "diànshì", en: "television", cat: "Place/Obj" },
  { cn: "钱", py: "qián", en: "money", cat: "Place/Obj" },

  // Time
  { cn: "今天", py: "jīntiān", en: "today", cat: "Time" },
  { cn: "明天", py: "míngtiān", en: "tomorrow", cat: "Time" },
  { cn: "现在", py: "xiànzài", en: "now", cat: "Time" },
  { cn: "昨天", py: "zuótiān", en: "yesterday", cat: "Time" },
  { cn: "早上", py: "zǎoshang", en: "morning", cat: "Time" },
  { cn: "晚上", py: "wǎnshang", en: "evening", cat: "Time" },
  { cn: "年", py: "nián", en: "year", cat: "Time" },
  { cn: "月", py: "yuè", en: "month", cat: "Time" },
  { cn: "号", py: "hào", en: "date; number", cat: "Time" },
  { cn: "星期", py: "xīngqī", en: "week", cat: "Time" },
  { cn: "点", py: "diǎn", en: "o'clock", cat: "Time" },
  { cn: "分钟", py: "fēnzhōng", en: "minute", cat: "Time" },

  // Abstract / Other Nouns
  { cn: "汉语", py: "Hànyǔ", en: "Chinese language", cat: "Noun" },
  { cn: "汉字", py: "Hànzì", en: "Chinese character", cat: "Noun" },
  { cn: "名字", py: "míngzi", en: "name", cat: "Noun" },
  { cn: "天气", py: "tiānqì", en: "weather", cat: "Noun" },
  { cn: "颜色", py: "yánsè", en: "color", cat: "Noun" },
  { cn: "里面", py: "lǐmiàn", en: "inside", cat: "Location" },
  { cn: "上边", py: "shàngbian", en: "top; above", cat: "Location" },

  // --- VERBS ---
  { cn: "谢谢", py: "xièxie", en: "to thank", cat: "Verb" },
  { cn: "再见", py: "zàijiàn", en: "goodbye", cat: "Verb" },
  { cn: "请", py: "qǐng", en: "please", cat: "Verb" },
  { cn: "是", py: "shì", en: "to be (is/am/are)", cat: "Verb" },
  { cn: "有", py: "yǒu", en: "to have", cat: "Verb" },
  { cn: "看", py: "kàn", en: "to see; to watch", cat: "Verb" },
  { cn: "吃", py: "chī", en: "to eat", cat: "Verb" },
  { cn: "喝", py: "hē", en: "to drink", cat: "Verb" },
  { cn: "去", py: "qù", en: "to go", cat: "Verb" },
  { cn: "叫", py: "jiào", en: "to be called", cat: "Verb" },
  { cn: "来", py: "lái", en: "to come", cat: "Verb" },
  { cn: "做", py: "zuò", en: "to do", cat: "Verb" },
  { cn: "坐", py: "zuò", en: "to sit", cat: "Verb" },
  { cn: "买", py: "mǎi", en: "to buy", cat: "Verb" },
  { cn: "画", py: "huà", en: "to draw", cat: "Verb" },
  { cn: "说话", py: "shuōhuà", en: "to speak", cat: "Verb" },
  { cn: "玩", py: "wán", en: "to play", cat: "Verb" },
  { cn: "学习", py: "xuéxí", en: "to study", cat: "Verb" },
  { cn: "睡觉", py: "shuì jiào", en: "to sleep", cat: "Verb" },
  { cn: "起床", py: "qǐ chuáng", en: "to get up", cat: "Verb" },
  { cn: "打电话", py: "dǎ diànhuà", en: "make phone call", cat: "Verb" },
  { cn: "爱", py: "ài", en: "to love", cat: "Verb" },
  { cn: "喜欢", py: "xǐhuan", en: "to like", cat: "Verb" },
  { cn: "认识", py: "rènshi", en: "to know", cat: "Verb" },
  { cn: "觉得", py: "juéde", en: "to think/feel", cat: "Verb" },
  { cn: "会", py: "huì", en: "can; know how to", cat: "Verb" },
  { cn: "要", py: "yào", en: "to want/need", cat: "Verb" },
  { cn: "可以", py: "kěyǐ", en: "can; may", cat: "Verb" },

  // --- ADJECTIVES ---
  { cn: "好", py: "hǎo", en: "good", cat: "Adj" },
  { cn: "多", py: "duō", en: "many; much", cat: "Adj" },
  { cn: "大", py: "dà", en: "big", cat: "Adj" },
  { cn: "小", py: "xiǎo", en: "small", cat: "Adj" },
  { cn: "长", py: "cháng", en: "long", cat: "Adj" },
  { cn: "高", py: "gāo", en: "tall", cat: "Adj" },
  { cn: "高兴", py: "gāoxìng", en: "happy", cat: "Adj" },
  { cn: "冷", py: "lěng", en: "cold", cat: "Adj" },
  { cn: "热", py: "rè", en: "hot", cat: "Adj" },
  { cn: "漂亮", py: "piàoliang", en: "beautiful", cat: "Adj" },
  { cn: "好吃", py: "hǎochī", en: "delicious", cat: "Adj" },
  { cn: "红", py: "hóng", en: "red", cat: "Adj" },
  { cn: "黄", py: "huáng", en: "yellow", cat: "Adj" },
  { cn: "绿", py: "lǜ", en: "green", cat: "Adj" },

  // --- PRONOUNS ---
  { cn: "我", py: "wǒ", en: "I; me", cat: "Pronoun" },
  { cn: "你", py: "nǐ", en: "you", cat: "Pronoun" },
  { cn: "他", py: "tā", en: "he; him", cat: "Pronoun" },
  { cn: "她", py: "tā", en: "she; her", cat: "Pronoun" },
  { cn: "我们", py: "wǒmen", en: "we; us", cat: "Pronoun" },
  { cn: "这", py: "zhè", en: "this", cat: "Pronoun" },
  { cn: "那", py: "nà", en: "that", cat: "Pronoun" },
  { cn: "哪", py: "nǎ", en: "which", cat: "Pronoun" },
  { cn: "谁", py: "shéi", en: "who; whom", cat: "Pronoun" },
  { cn: "什么", py: "shénme", en: "what", cat: "Pronoun" },
  { cn: "几", py: "jǐ", en: "how many", cat: "Pronoun" },
  { cn: "怎么", py: "zěnme", en: "how", cat: "Pronoun" },
  { cn: "怎么样", py: "zěnmeyàng", en: "how is it?", cat: "Pronoun" },
  { cn: "多少", py: "duōshao", en: "how many/much", cat: "Pronoun" },

  // --- NUMBERS ---
  { cn: "零", py: "líng", en: "zero", cat: "Number" },
  { cn: "一", py: "yī", en: "one", cat: "Number" },
  { cn: "二", py: "èr", en: "two", cat: "Number" },
  { cn: "三", py: "sān", en: "three", cat: "Number" },
  { cn: "四", py: "sì", en: "four", cat: "Number" },
  { cn: "五", py: "wǔ", en: "five", cat: "Number" },
  { cn: "六", py: "liù", en: "six", cat: "Number" },
  { cn: "七", py: "qī", en: "seven", cat: "Number" },
  { cn: "八", py: "bā", en: "eight", cat: "Number" },
  { cn: "九", py: "jiǔ", en: "nine", cat: "Number" },
  { cn: "十", py: "shí", en: "ten", cat: "Number" },
  { cn: "两", py: "liǎng", en: "two (quantity)", cat: "Number" },
  { cn: "百", py: "bǎi", en: "hundred", cat: "Number" },

  // --- PHRASES/PARTICLES ---
  { cn: "不客气", py: "bú kèqi", en: "you're welcome", cat: "Phrase" },
  { cn: "对不起", py: "duìbuqǐ", en: "sorry", cat: "Phrase" },
  { cn: "没关系", py: "méi guānxi", en: "never mind", cat: "Phrase" },
  { cn: "个", py: "gè", en: "measure word", cat: "Grammar" },
  { cn: "岁", py: "suì", en: "years old", cat: "Grammar" },
  { cn: "块", py: "kuài", en: "piece/yuan", cat: "Grammar" },
  { cn: "只", py: "zhī", en: "mw for animals", cat: "Grammar" },
  { cn: "不", py: "bù", en: "not; no", cat: "Grammar" },
  { cn: "很", py: "hěn", en: "very", cat: "Grammar" },
  { cn: "也", py: "yě", en: "also; too", cat: "Grammar" },
  { cn: "没有", py: "méiyǒu", en: "don't have", cat: "Grammar" },
  { cn: "真", py: "zhēn", en: "really", cat: "Grammar" },
  { cn: "和", py: "hé", en: "and", cat: "Grammar" },
  { cn: "在", py: "zài", en: "at/in", cat: "Grammar" },
  { cn: "比", py: "bǐ", en: "than (comparison)", cat: "Grammar" },
  { cn: "的", py: "de", en: "possessive particle", cat: "Grammar" },
  { cn: "吗", py: "ma", en: "question particle", cat: "Grammar" },
  { cn: "了", py: "le", en: "past particle", cat: "Grammar" },
  { cn: "呢", py: "ne", en: "question particle", cat: "Grammar" }
];

const MODES = {
  PY_TO_EN: 'py_to_en',
  EN_TO_PY: 'en_to_py',
  BLANK: 'blank'
};

const App = () => {
  const [view, setView] = useState('home'); // home, quiz, dictionary, result
  const [mode, setMode] = useState(MODES.PY_TO_EN);
  const [questions, setQuestions] = useState([]);
  const [currIdx, setCurrIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [blankInput, setBlankInput] = useState('');
  
  // Dictionary State
  const [searchTerm, setSearchTerm] = useState('');
  
  // Quiz Options
  const [quizLength, setQuizLength] = useState(20); // 10, 20, 50, or 'all'

  const filteredVocab = useMemo(() => {
    return VOCABULARY.filter(item => 
      item.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.py.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.cn.includes(searchTerm)
    );
  }, [searchTerm]);

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const startQuiz = (selectedMode) => {
    setMode(selectedMode);
    
    // Determine pool size
    let poolSize = quizLength === 'all' ? VOCABULARY.length : quizLength;
    const pool = shuffle(VOCABULARY).slice(0, poolSize);
    
    const set = pool.map(q => {
      const others = VOCABULARY.filter(v => v.py !== q.py);
      const distractors = shuffle(others).slice(0, 3);
      const options = shuffle([q, ...distractors]);
      return { item: q, options };
    });
    
    setQuestions(set);
    setCurrIdx(0);
    setScore(0);
    setFeedback(null);
    setBlankInput('');
    setView('quiz');
  };

  const checkAnswer = (answer) => {
    if (feedback) return;
    const isCorrect = answer.py === questions[currIdx].item.py;
    setFeedback({ isCorrect, selected: answer.py });
    if (isCorrect) setScore(s => s + 1);
    
    setTimeout(() => {
      if (currIdx < questions.length - 1) {
        setCurrIdx(i => i + 1);
        setFeedback(null);
        setBlankInput('');
      } else {
        setView('result');
      }
    }, 1000);
  };

  const checkBlank = (e) => {
    e?.preventDefault();
    if (feedback || !blankInput.trim()) return;

    const correctAns = questions[currIdx].item.en.toLowerCase();
    const userInput = blankInput.trim().toLowerCase();
    
    // Flexible matching for blank answers
    const isCorrect = correctAns.includes(userInput) && userInput.length >= 2 || userInput === correctAns;

    setFeedback({ isCorrect, selected: blankInput });
    if (isCorrect) setScore(s => s + 1);

    setTimeout(() => {
      if (currIdx < questions.length - 1) {
        setCurrIdx(i => i + 1);
        setFeedback(null);
        setBlankInput('');
      } else {
        setView('result');
      }
    }, 1500);
  };

  const DictionaryView = () => (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6">
      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => setView('home')} className="p-3 bg-white rounded-xl shadow-sm hover:bg-slate-100 transition-colors">
            <Home size={20} className="text-slate-600" />
          </button>
          <h1 className="text-2xl font-bold text-slate-800">Dictionary ({VOCABULARY.length} Words)</h1>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search English, Pinyin, or Chinese..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border-2 border-transparent focus:border-indigo-500 outline-none text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-1 bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden flex flex-col">
          <div className="overflow-y-auto flex-1 p-2">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Chinese</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pinyin</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">English</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredVocab.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-md">
                        {row.cat}
                      </span>
                    </td>
                    <td className="p-4 text-xl font-bold text-slate-800">{row.cn}</td>
                    <td className="p-4 font-medium text-slate-600">{row.py}</td>
                    <td className="p-4 text-slate-500">{row.en}</td>
                  </tr>
                ))}
                {filteredVocab.length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-slate-400">
                      No words found matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const HomeView = () => (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-900">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-500 p-8 text-white text-center">
          <BookOpen size={64} className="mx-auto mb-4 drop-shadow-lg" />
          <h1 className="text-3xl font-black mb-1">Mandarin Master</h1>
          <p className="opacity-80 text-sm font-medium">Complete PDF Vocabulary</p>
          <div className="mt-4 inline-block bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold">
            {VOCABULARY.length} Words Loaded
          </div>
        </div>
        
        <div className="p-8 space-y-4">
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl mb-4 border border-slate-200">
            <span className="text-sm font-bold text-slate-500 ml-2">Questions:</span>
            <div className="flex gap-2">
              {[10, 20, 50, 'all'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setQuizLength(opt)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    quizLength === opt 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {opt === 'all' ? 'ALL' : opt}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => startQuiz(MODES.PY_TO_EN)}
            className="w-full group flex items-center justify-between p-4 bg-white border-2 border-slate-100 rounded-2xl hover:border-indigo-400 hover:bg-indigo-50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                <span className="font-bold text-lg">A</span>
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-400 uppercase">Standard</span>
                <span className="font-bold text-slate-800">Pinyin → English</span>
              </div>
            </div>
          </button>

          <button 
            onClick={() => startQuiz(MODES.EN_TO_PY)}
            className="w-full group flex items-center justify-between p-4 bg-white border-2 border-slate-100 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <ArrowRightLeft size={20} />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-400 uppercase">Standard</span>
                <span className="font-bold text-slate-800">English → Pinyin</span>
              </div>
            </div>
          </button>

          <button 
            onClick={() => startQuiz(MODES.BLANK)}
            className="w-full group flex items-center justify-between p-4 bg-white border-2 border-slate-100 rounded-2xl hover:border-orange-400 hover:bg-orange-50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Keyboard size={20} />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-400 uppercase">Hardcore</span>
                <span className="font-bold text-slate-800">Type the Answer</span>
              </div>
            </div>
          </button>

          <div className="h-px bg-slate-100 my-2"></div>

          <button 
            onClick={() => setView('dictionary')}
            className="w-full group flex items-center justify-center gap-2 p-3 text-slate-500 font-bold hover:text-indigo-600 transition-colors"
          >
            <List size={20} /> View All Words
          </button>
        </div>
      </div>
    </div>
  );

  const QuizView = () => {
    const q = questions[currIdx];
    if (!q) return null;

    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setView('home')} className="p-2 hover:bg-white rounded-xl transition-colors text-slate-400 hover:text-slate-600">
              <Home size={24} />
            </button>
            <div className="flex-1 mx-4">
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-300" 
                  style={{ width: `${((currIdx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
            <span className="font-bold text-slate-400 text-sm">
              {currIdx + 1}/{questions.length}
            </span>
          </div>

          {/* Card */}
          <div className="bg-white rounded-[2rem] shadow-xl p-8 text-center mb-6 relative overflow-hidden min-h-[260px] flex flex-col justify-center border border-slate-100">
            {feedback && (
              <div className={`absolute inset-0 z-20 flex flex-col items-center justify-center backdrop-blur-sm bg-white/60 animate-in fade-in zoom-in duration-200`}>
                {feedback.isCorrect ? (
                  <CheckCircle2 size={80} className="text-green-500 mb-2 drop-shadow-sm" />
                ) : (
                  <div className="flex flex-col items-center">
                    <XCircle size={80} className="text-red-500 mb-2 drop-shadow-sm" />
                    <p className="text-lg font-bold text-slate-800 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                      Answer: <span className="text-indigo-600">{q.item.en}</span>
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mb-2">
              <span className="px-3 py-1 bg-slate-100 text-slate-400 rounded-full text-xs font-bold uppercase tracking-wider">
                {q.item.cat}
              </span>
            </div>
            
            <h2 className="text-5xl font-black text-slate-800 mb-4 tracking-tight">
              {mode === MODES.PY_TO_EN || mode === MODES.BLANK ? q.item.py : q.item.en}
            </h2>
            <div className="text-3xl font-bold text-indigo-400 select-none">
              {q.item.cn}
            </div>
          </div>

          {/* Input Area */}
          {mode === MODES.BLANK ? (
            <form onSubmit={checkBlank} className="space-y-4">
              <input 
                autoFocus
                type="text"
                placeholder="Type meaning in English..."
                className="w-full p-5 bg-white border-2 border-slate-200 rounded-2xl text-xl font-bold text-center outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all"
                value={blankInput}
                onChange={(e) => setBlankInput(e.target.value)}
                disabled={feedback !== null}
              />
              <button 
                type="submit"
                className="w-full p-5 bg-indigo-600 text-white rounded-2xl text-lg font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50"
              >
                Submit Answer
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((opt, i) => {
                const isSelected = feedback?.selected === opt.py;
                const isCorrect = opt.py === q.item.py;
                
                let btnStyle = "bg-white border-2 border-slate-100 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50";
                
                if (feedback) {
                  if (isCorrect) btnStyle = "bg-green-500 border-green-500 text-white shadow-md shadow-green-200";
                  else if (isSelected) btnStyle = "bg-red-500 border-red-500 text-white shadow-md shadow-red-200";
                  else btnStyle = "opacity-40 bg-slate-50 border-slate-100";
                }

                return (
                  <button
                    key={i}
                    onClick={() => checkAnswer(opt)}
                    disabled={feedback !== null}
                    className={`w-full p-5 rounded-2xl text-lg font-bold text-left flex items-center transition-all ${btnStyle}`}
                  >
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 text-xs font-black ${feedback ? 'bg-white/20' : 'bg-slate-100 text-slate-400'}`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {mode === MODES.PY_TO_EN ? opt.en : opt.py}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const ResultView = () => (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 text-center border border-slate-100">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500">
          <Trophy size={48} />
        </div>
        <h1 className="text-4xl font-black mb-2">Quiz Complete!</h1>
        <p className="text-slate-400 font-medium mb-8">You just practiced {questions.length} words.</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 p-5 rounded-2xl">
            <span className="block text-xs font-bold text-slate-400 uppercase mb-1">Score</span>
            <span className="text-3xl font-black text-indigo-600">{Math.round((score / questions.length) * 100)}%</span>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl">
            <span className="block text-xs font-bold text-slate-400 uppercase mb-1">Correct</span>
            <span className="text-3xl font-black text-green-500">{score}/{questions.length}</span>
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => startQuiz(mode)}
            className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
          >
            <RefreshCw size={20} /> Restart Quiz
          </button>
          <button 
            onClick={() => setView('home')}
            className="w-full py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="antialiased font-sans">
      {view === 'home' && <HomeView />}
      {view === 'quiz' && <QuizView />}
      {view === 'dictionary' && <DictionaryView />}
      {view === 'result' && <ResultView />}
    </div>
  );
};

export default App;