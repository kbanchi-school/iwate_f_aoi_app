import { Avatar, Accessory, User, QuizGroup, RankingEntry } from './types';
import { RabbitIcon, PandaIcon, SmileyIcon, HatIcon, SunglassesIcon, GlassesIcon, CatIcon, DogIcon, RibbonIcon, CrownIcon, SnakeIcon, ChameleonIcon, ChickIcon, ChickenIcon, HorseIcon, SkeletonIcon, HeartIcon, MochiIcon, SenbeiIcon, FriedEggIcon, SheepIcon, MonkeyIcon, DragonIcon, SlimeIcon, GhostIcon, PropellerBeanieIcon, MustacheIcon, HeadphonesIcon, ScarfIcon } from './components/Icons';

export const TEACHER_PASSWORD = 'teacher123'; // This is now a legacy constant, login is handled via accounts.

export const AVATARS: Avatar[] = [
  { id: 'avatar1', name: 'うさぎ', icon: RabbitIcon, price: 0 },
  { id: 'avatar4', name: 'ねこ', icon: CatIcon, price: 0 },
  { id: 'avatar2', name: 'パンダ', icon: PandaIcon, price: 500 },
  { id: 'avatar5', name: 'いぬ', icon: DogIcon, price: 600 },
  { id: 'avatar3', name: 'スマイリー', icon: SmileyIcon, price: 750 },
  { id: 'avatar6', name: 'ヘビ', icon: SnakeIcon, price: 800 },
  { id: 'avatar7', name: 'カメレオン', icon: ChameleonIcon, price: 850 },
  { id: 'avatar8', name: 'ひよこ', icon: ChickIcon, price: 700 },
  { id: 'avatar9', name: 'にわとり', icon: ChickenIcon, price: 750 },
  { id: 'avatar10', name: '馬', icon: HorseIcon, price: 900 },
  { id: 'avatar11', name: '骸骨', icon: SkeletonIcon, price: 1200 },
  { id: 'avatar12', name: 'ハート', icon: HeartIcon, price: 650 },
  { id: 'avatar13', name: 'もち', icon: MochiIcon, price: 550 },
  { id: 'avatar14', name: 'せんべい', icon: SenbeiIcon, price: 550 },
  { id: 'avatar15', name: '目玉焼き', icon: FriedEggIcon, price: 600 },
  { id: 'avatar16', name: 'ひつじ', icon: SheepIcon, price: 800 },
  { id: 'avatar17', name: '猿', icon: MonkeyIcon, price: 850 },
  { id: 'avatar18', name: 'ドラゴン', icon: DragonIcon, price: 1500 },
  { id: 'avatar19', name: 'スライム', icon: SlimeIcon, price: 950 },
  { id: 'avatar20', name: 'ゴースト', icon: GhostIcon, price: 1100 },
];

export const ACCESSORIES: Accessory[] = [
  { id: 'accessory1', name: 'ぼうし', icon: HatIcon, price: 600 },
  { id: 'accessory2', name: 'サングラス', icon: SunglassesIcon, price: 800 },
  { id: 'accessory3', name: 'メガネ', icon: GlassesIcon, price: 550 },
  { id: 'accessory4', name: 'リボン', icon: RibbonIcon, price: 500 },
  { id: 'accessory5', name: '王冠', icon: CrownIcon, price: 1000 },
  { id: 'accessory6', name: 'プロペラ帽', icon: PropellerBeanieIcon, price: 750 },
  { id: 'accessory7', name: 'ヒゲ', icon: MustacheIcon, price: 650 },
  { id: 'accessory8', name: 'ヘッドホン', icon: HeadphonesIcon, price: 900 },
  { id: 'accessory9', name: 'スカーフ', icon: ScarfIcon, price: 700 },
];

export const INITIAL_STUDENT_USER: User = {
  id: 'student1',
  email: 'yuki@example.com',
  password: 'password',
  nickname: '生徒',
  avatarId: 'avatar1',
  accessoryIds: [],
  points: 250,
  correctAnswers: 15,
  isTeacher: false,
  ownedAvatarIds: ['avatar1', 'avatar4'],
  ownedAccessoryIds: [],
  className: '2-A',
};

export const INITIAL_TEACHER_USER: User = {
  id: 'teacher1',
  email: 'teacher@example.com',
  password: 'password',
  nickname: '佐藤先生',
  avatarId: 'avatar1',
  accessoryIds: ['accessory3'],
  points: 9999,
  correctAnswers: 100,
  isTeacher: true,
  ownedAvatarIds: ['avatar1', 'avatar4', 'avatar2'],
  ownedAccessoryIds: ['accessory3', 'accessory4'],
  className: '職員',
};

const twoAStudentNames = ['ひなた', 'りく', 'さくら', 'ゆうと', 'ゆい', 'はると', 'みお', 'れん', 'りん', 'そうた', 'あかり', 'いつき'];
const twoAStudents: User[] = Array.from({ length: 12 }, (_, i) => ({
    id: `student-2a-${i + 1}`,
    email: `student.2a.${i + 1}@example.com`,
    password: 'password',
    nickname: twoAStudentNames[i],
    avatarId: AVATARS[i % 5].id,
    accessoryIds: i % 3 === 0 ? [ACCESSORIES[i % ACCESSORIES.length].id] : [],
    points: Math.floor(Math.random() * 2000) + 100,
    correctAnswers: Math.floor(Math.random() * 80) + 10,
    isTeacher: false,
    ownedAvatarIds: ['avatar1', 'avatar4'],
    ownedAccessoryIds: [],
    className: '2-A',
}));

export const MOCK_USERS: User[] = [
    INITIAL_STUDENT_USER,
    INITIAL_TEACHER_USER,
    { id: 'student2', email: 'hana@example.com', password: 'password', nickname: 'はな', avatarId: 'avatar2', accessoryIds: [], points: 1200, correctAnswers: 80, isTeacher: false, ownedAvatarIds: ['avatar1', 'avatar4', 'avatar2'], ownedAccessoryIds: [], className: '2-A' },
    ...twoAStudents,
    { id: 'student3', email: 'kenta@example.com', password: 'password', nickname: 'けんた', avatarId: 'avatar1', accessoryIds: ['accessory1'], points: 850, correctAnswers: 220, isTeacher: false, ownedAvatarIds: ['avatar1', 'avatar4'], ownedAccessoryIds: ['accessory1'], className: '2-B' },
    { id: 'student4', email: 'misaki@example.com', password: 'password', nickname: 'みさき', avatarId: 'avatar3', accessoryIds: ['accessory2'], points: 2300, correctAnswers: 250, isTeacher: false, ownedAvatarIds: ['avatar1','avatar4','avatar3'], ownedAccessoryIds: ['accessory2'], className: '1-C' },
    ...Array.from({ length: 11 }, (_, i) => ({
        id: `student${i + 5}`,
        email: `student${i + 5}@example.com`,
        password: 'password',
        nickname: `生徒${i + 5}`,
        avatarId: AVATARS[i % AVATARS.length].id,
        accessoryIds: [],
        points: Math.floor(Math.random() * 2000),
        correctAnswers: Math.floor(Math.random() * 140),
        isTeacher: false,
        ownedAvatarIds: ['avatar1', 'avatar4'],
        ownedAccessoryIds: [],
        className: ['1-A', '1-B', '2-C', '3-A'][i % 4],
    }))
];


export const INITIAL_QUIZ_GROUPS: QuizGroup[] = [
  {
    id: 'group1',
    title: '算数クイズ Lv.1',
    questions: [
      { id: 'q1-1', text: '3 + 5 は？', options: ['7', '8', '9', '10'], correctAnswerIndex: 1, points: 10 },
      { id: 'q1-2', text: '10 - 4 は？', options: ['5', '6', '7', '8'], correctAnswerIndex: 1, points: 10 },
      { id: 'q1-3', text: '2 x 4 は？', options: ['6', '8', '10', '12'], correctAnswerIndex: 1, points: 10 },
    ],
    creatorId: 'teacher1',
  },
  {
    id: 'group2',
    title: '歴史クイズ Lv.1',
    questions: [
      { id: 'q2-1', text: '日本の首都は？', options: ['大阪', '京都', '東京', '福岡'], correctAnswerIndex: 2, points: 10 },
      { id: 'q2-2', text: '江戸幕府を開いた人は？', options: ['織田信長', '豊臣秀吉', '徳川家康', '足利義満'], correctAnswerIndex: 2, points: 15 },
    ],
    creatorId: 'teacher1',
  },
  {
    id: 'group3',
    title: '歴史クイズ(中2レベル)',
    questions: [
        { id: 'q3-1', text: '1867年、徳川慶喜が政権を朝廷に返した出来事を何という？', options: ['版籍奉還', '大政奉還', '廃藩置県', '王政復古の大号令'], correctAnswerIndex: 1, points: 20 },
        { id: 'q3-2', text: '明治政府が目指した、経済を発展させて国を豊かにし、軍隊を強くする政策のスローガンは？', options: ['殖産興業', '富国強兵', '文明開化', '地租改正'], correctAnswerIndex: 1, points: 20 },
        { id: 'q3-3', text: '日清戦争の講和条約である下関条約が結ばれたのは西暦何年？', options: ['1885年', '1895年', '1905年', '1915年'], correctAnswerIndex: 1, points: 25 },
    ],
    creatorId: 'teacher1',
  },
  {
      id: 'group4',
      title: '理科クイズ(中2レベル)',
      questions: [
          { id: 'q4-1', text: '物質が酸素と結びつく化学変化を何という？', options: ['還元', '分解', '化合', '酸化'], correctAnswerIndex: 3, points: 20 },
          { id: 'q4-2', text: '血液の成分のうち、酸素を運ぶ役割を持つのはどれ？', options: ['赤血球', '白血球', '血小板', '血しょう'], correctAnswerIndex: 0, points: 20 },
          { id: 'q4-3', text: '日本の天気に大きな影響を与える、春に現れる移動性高気圧と低気圧が交互に通過する気圧配置は何？', options: ['西高東低', '南高北低', '梅雨前線', '偏西風'], correctAnswerIndex: 0, points: 25 },
      ],
      creatorId: 'teacher1',
  },
  {
      id: 'group5',
      title: '数学クイズ(中2レベル)',
      questions: [
          { id: 'q5-1', text: '連立方程式 2x + y = 7, x - y = -1 の解は？', options: ['x=1, y=2', 'x=2, y=3', 'x=3, y=1', 'x=4, y=-1'], correctAnswerIndex: 1, points: 30 },
          { id: 'q5-2', text: '五角形の内角の和は何度？', options: ['360度', '540度', '720度', '900度'], correctAnswerIndex: 1, points: 20 },
          { id: 'q5-3', text: '1つのサイコロを振った時、3の目が出る確率は？', options: ['1/2', '1/3', '1/6', '1/5'], correctAnswerIndex: 2, points: 15 },
      ],
      creatorId: 'teacher1',
  },
];