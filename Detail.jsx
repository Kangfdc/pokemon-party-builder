import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

// 1. 도구 140개 전체 매핑
const itemTranslations = {
    "none": "선택 안함", "black-belt": "검은띠", "black-glasses": "검은안경", "bright-powder": "반짝가루", "charcoal": "목탄",
    "choice-scarf": "구애스카프", "dragon-fang": "용의이빨", "fairy-feather": "요정의깃털", "focus-band": "기합의머리띠",
    "focus-sash": "기합의띠", "hard-stone": "딱딱한돌", "king-rock": "왕의징표석", "leftovers": "먹다남은음식",
    "electric-orb": "전기구슬", "magnet": "자석", "mental-herb": "멘탈허브", "metal-coat": "금속코트",
    "miracle-seed": "기적의씨", "mystic-water": "신비의물방울", "never-melt-ice": "녹지않는얼음", "poison-barb": "독바늘",
    "quick-claw": "선제공격손톱", "scope-lens": "초점렌즈", "sharp-beak": "예리한부리", "shell-bell": "조개껍질방울",
    "silk-scarf": "실크스카프", "silver-powder": "은빛가루", "soft-sand": "부드러운모래", "spell-tag": "저주의부적",
    "twisted-spoon": "휘어진스푼", "white-herb": "하양허브", "abomasite": "눈설왕나이트", "absolite": "앱솔나이트",
    "aerodactylite": "프테라나이트", "aggronite": "보스로라나이트", "alakazite": "후디나이트", "altarianite": "파비코리나이트",
    "ampharosite": "전룡나이트", "audinite": "다부니나이트", "banettite": "다크펫나이트", "beedrillite": "독침붕나이트",
    "blastoisinite": "거북왕나이트", "cameruptite": "폭타나이트", "chandelite": "샹델라나이트", "charizardite-x": "리자몽나이트X",
    "charizardite-y": "리자몽나이트Y", "chesnaughtite": "브리가론나이트", "chimechite": "치렁나이트", "clefablite": "픽시나이트",
    "crabominablite": "모단단게나이트", "delphoxite": "마폭시나이트", "dragonitite": "망나뇽나이트", "drampite": "할비롱나이트",
    "emboarite": "염무왕나이트", "excadrillite": "몰드류나이트", "feraligatrite": "장크로다일나이트", "floettite": "플라엣테나이트",
    "froslassite": "눈여아나이트", "galladite": "엘레이드나이트", "garchompite": "한카리아스나이트", "gardevoirite": "가디안나이트",
    "gengarite": "팬텀나이트", "glaliite": "얼음귀신나이트", "glimmorite": "킬라플로르나이트", "golurkite": "골루그나이트",
    "greninjite": "개굴닌자나이트", "gyaradosite": "갸라도스나이트", "hawluchite": "루차불나이트", "heracrossite": "헤라크로스나이트",
    "houndoominite": "헬가나이트", "kangaskhanite": "캥카나이트", "lopunnite": "이어롭나이트", "lucarionite": "루카리오나이트",
    "manectite": "썬더볼트나이트", "medichamite": "요가램나이트", "meganiumite": "메가니움나이트", "meowsticite": "냐오닉스나이트",
    "pidgeotite": "피죤투나이트", "pinsirite": "쁘사이저나이트", "sableite": "깜까미나이트", "scizorite": "핫삼나이트",
    "scovillite": "스코빌런나이트", "sharpedonite": "샤크니아나이트", "skarmorite": "무장조나이트", "slowbronite": "야도란나이트",
    "starminite": "아쿠스타나이트", "steelixite": "강철톤나이트", "tyranitarite": "마기라스나이트", "venusaurite": "이상해꽃나이트",
    "victreebelite": "우츠보트나이트", "raichunite-x": "라이츄나이트X", "raichunite-y": "라이츄나이트Y", "rawst-berry": "배리열매",
    "babiri-berry": "바리비열매", "chilan-berry": "루미열매", "chesto-berry": "버치열매", "pecha-berry": "유루열매",
    "chople-berry": "카리열매", "cobble-berry": "로플열매", "coba-berry": "바코열매", "colbur-berry": "마코열매",
    "haban-berry": "하반열매", "kasib-berry": "수불열매", "kebia-berry": "으름열매", "leppa-berry": "과사열매",
    "lum-berry": "리샘열매", "occa-berry": "오카열매", "oran-berry": "오랭열매", "passho-berry": "꼬시개열매",
    "payapa-berry": "야파열매", "pecha-berry-2": "복슝열매", "persim-berry": "시몬열매", "rawst-berry-2": "복분열매",
    "rind-berry": "린드열매", "roseli-berry": "로셀열매", "shuca-berry": "슈캐열매", "sitrus-berry": "자뭉열매",
    "tang-berry": "리체열매", "wacan-berry": "초나열매", "yache-berry": "플카열매", "bug-ticket": "벌레타입 티켓",
    "dark-ticket": "악타입 티켓", "dragon-ticket": "드래곤타입 티켓", "electric-ticket": "전기타입 티켓",
    "fairy-ticket": "페어리타입 티켓", "fighting-ticket": "격투타입 티켓", "fire-ticket": "불꽃타입 티켓",
    "flying-ticket": "비행타입 티켓", "ghost-ticket": "고스트타입 티켓", "grass-ticket": "풀타입 티켓",
    "ground-ticket": "땅타입 티켓", "ice-ticket": "얼음타입 티켓", "normal-ticket": "노말타입 티켓",
    "poison-ticket": "독타입 티켓", "psychic-ticket": "에스퍼타입 티켓", "quick-coupon": "퀵 쿠폰",
    "rock-ticket": "바위타입 티켓", "steel-ticket": "강철타입 티켓", "teammate-ticket": "동료 티켓",
    "training-ticket": "트레이닝 티켓", "water-ticket": "물타입 티켓"
};

const natures = [
    { id: "hardy", ko: "노력" }, { id: "lonely", ko: "외로움" }, { id: "brave", ko: "용감" }, { id: "adamant", ko: "고집" },
    { id: "naughty", ko: "개구쟁이" }, { id: "bold", ko: "대담" }, { id: "docile", ko: "온순" }, { id: "relaxed", ko: "무사태평" },
    { id: "impish", ko: "장난꾸러기" }, { id: "lax", ko: "촐랑" }, { id: "timid", ko: "겁쟁이" }, { id: "hasty", ko: "성급" },
    { id: "serious", ko: "성실" }, { id: "jolly", ko: "명랑" }, { id: "naive", ko: "천진난만" }, { id: "modest", ko: "조심" },
    { id: "mild", ko: "의젓" }, { id: "quiet", ko: "냉정" }, { id: "bashful", ko: "수줍음" }, { id: "rash", ko: "건방" },
    { id: "calm", ko: "차분" }, { id: "gentle", ko: "얌전" }, { id: "sassy", ko: "건방" }, { id: "careful", ko: "신중" },
    { id: "quirky", ko: "변덕" }
];

const statName = { hp: "HP", attack: "공격", defense: "방어", "special-attack": "특공", "special-defense": "특방", speed: "스피드" };

export default function Detail() {
    const { name } = useParams();
    const navigate = useNavigate();

    // 상태들
    const [pokemon, setPokemon] = useState(null);
    const [allMoves, setAllMoves] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [koreanName, setKoreanName] = useState("");
    const [stats, setStats] = useState([]);
    const [selectedItem, setSelectedItem] = useState("none");
    const [nature, setNature] = useState("hardy");
    const [selectedMoves, setSelectedMoves] = useState(["none", "none", "none", "none"]);

    // 파티 상태
    const [parties, setParties] = useState(() => JSON.parse(localStorage.getItem("parties")) || [{ name: "기본 파티", pokemon: [] }]);
    const [selectedPartyIdx, setSelectedPartyIdx] = useState(0);
    const [newPartyName, setNewPartyName] = useState("");

    useEffect(() => {
        const load = async () => {
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
            setPokemon(res.data);
            setStats(res.data.stats.map(s => ({ name: s.stat.name, value: s.base_stat })));
            const movesRes = await axios.get("https://pokeapi.co/api/v2/move?limit=1000");
            setAllMoves(movesRes.data.results);
            const sp = await axios.get(res.data.species.url);
            setKoreanName(sp.data.names.find(n => n.language.name === "ko")?.name || name);
        };
        load();
    }, [name]);

    const filteredMoves = useMemo(() => {
        const filtered = allMoves.filter(m => m.name.includes(searchTerm.toLowerCase()));
        const selected = allMoves.filter(m => selectedMoves.includes(m.name));
        return Array.from(new Set([...selected, ...filtered]));
    }, [searchTerm, allMoves, selectedMoves]);

    const handleSave = () => {
        const updatedParties = [...parties];
        const pokeData = { name, item: selectedItem, nature, moves: selectedMoves };
        const party = updatedParties[selectedPartyIdx];
        const existIdx = party.pokemon.findIndex(p => p.name === name);
        if (existIdx !== -1) party.pokemon[existIdx] = pokeData;
        else party.pokemon.push(pokeData);
        setParties(updatedParties);
        localStorage.setItem("parties", JSON.stringify(updatedParties));
        alert(`${party.name}에 저장 완료!`);
    };

    if (!pokemon) return <div style={{ textAlign: 'center', marginTop: '50px' }}>로딩 중...</div>;
    const total = stats.reduce((a, b) => a + b.value, 0);

    return (
        <div style={styles.container}>
            <button onClick={() => navigate("/")} style={styles.backBtn}>⬅️ 돌아가기</button>

            <div style={styles.section}>
                <h3>📂 파티 관리</h3>
                <select value={selectedPartyIdx} onChange={(e) => setSelectedPartyIdx(Number(e.target.value))} style={styles.select}>
                    {parties.map((p, i) => <option key={i} value={i}>{p.name}</option>)}
                </select>
                <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                    <input value={newPartyName} onChange={(e) => setNewPartyName(e.target.value)} placeholder="새 파티 이름" style={{ flex: 1, padding: '8px' }} />
                    <button onClick={() => {
                        const updated = [...parties, { name: newPartyName, pokemon: [] }];
                        setParties(updated);
                        localStorage.setItem("parties", JSON.stringify(updated));
                        setNewPartyName("");
                    }}>추가</button>
                </div>
            </div>

            <div style={styles.header}><h1>{koreanName}</h1></div>

            <div style={styles.topSection}>
                <div style={styles.imageBox}><img src={pokemon.sprites.front_default} alt={name} style={styles.sprite} /></div>
                <div style={styles.configBox}>
                    <label style={styles.label}>지닌물건</label>
                    <select value={selectedItem} onChange={e => setSelectedItem(e.target.value)} style={styles.select}>
                        {Object.entries(itemTranslations).map(([id, val]) => <option key={id} value={id}>{val}</option>)}
                    </select>
                    <label style={styles.label}>성격</label>
                    <select value={nature} onChange={e => setNature(e.target.value)} style={styles.select}>
                        {natures.map(n => <option key={n.id} value={n.id}>{n.ko}</option>)}
                    </select>
                </div>
            </div>

            <div style={styles.section}>
                <h3>📊 종족값 (총합 : {total})</h3>
                <div style={styles.statsGrid}>
                    {stats.map(s => <div key={s.name} style={styles.statItem}><strong>{statName[s.name]} : </strong> {s.value}</div>)}
                </div>
            </div>

            <div style={styles.section}>
                <h3>⚔️ 기술 배치</h3>
                <input type="text" placeholder="기술 검색 (영문)..." onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchBar} />
                <div style={styles.movesGrid}>
                    {selectedMoves.map((m, i) => (
                        <select key={i} value={m} onChange={e => {
                            const n = [...selectedMoves]; n[i] = e.target.value; setSelectedMoves(n);
                        }} style={styles.select}>
                            <option value="none">기술 선택</option>
                            {filteredMoves.map(mv => <option key={mv.name} value={mv.name}>{mv.name}</option>)}
                        </select>
                    ))}
                </div>
            </div>
            <button onClick={handleSave} style={styles.saveBtn}>💾 {parties[selectedPartyIdx].name}에 저장</button>
        </div>
    );
}

const styles = {
    // 전체 컨테이너: 약간의 여백과 짙은 배경
    container: {
        maxWidth: "650px", margin: "0 auto", padding: "30px 20px",
        backgroundColor: "#0f0f0f", color: "#e0e0e0",
        borderRadius: "24px", minHeight: "100vh",
        boxShadow: "0 20px 50px rgba(0,0,0,0.8)"
    },
    loading: { textAlign: "center", marginTop: "100px", color: "#888", fontSize: "18px" },

    // 버튼: 은은한 테두리 효과
    backBtn: {
        background: "#1e1e1e", border: "1px solid #333", color: "#aaa",
        padding: "10px 20px", borderRadius: "12px", cursor: "pointer",
        marginBottom: "25px", transition: "0.3s"
    },

    // 헤더 섹션: 포켓몬 이미지 강조
    headerSection: {
        display: "flex", alignItems: "center", gap: "25px", padding: "25px",
        backgroundColor: "#181818", borderRadius: "20px", marginBottom: "25px",
        border: "1px solid #2a2a2a"
    },
    imageBox: {
        width: "110px", height: "110px", backgroundColor: "#222",
        borderRadius: "50%", display: "flex", justifyContent: "center",
        alignItems: "center", border: "4px solid #333"
    },
    sprite: { width: "90px" },
    infoBox: { flex: 1 },

    // 섹션: 카드형 레이아웃
    section: {
        backgroundColor: "#181818", padding: "24px", borderRadius: "20px",
        marginBottom: "20px", border: "1px solid #2a2a2a"
    },
    label: { display: "block", fontSize: "13px", color: "#00d4ff", marginBottom: "8px", marginTop: "15px", textTransform: "uppercase", letterSpacing: "1px" },

    // 폼 요소: 통일된 다크 인풋 스타일
    select: {
        width: "100%", padding: "14px", borderRadius: "12px",
        backgroundColor: "#222", color: "#fff", border: "1px solid #333",
        fontSize: "15px", outline: "none", cursor: "pointer"
    },

    // 종족값 그리드: 깔끔한 통계 카드
    statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: "15px" },
    statCard: {
        backgroundColor: "#222", padding: "12px", borderRadius: "12px",
        display: "flex", flexDirection: "column", alignItems: "center", border: "1px solid #333"
    },

    // 검색 및 기술 배치
    searchBar: {
        width: "100%", padding: "14px", borderRadius: "12px",
        backgroundColor: "#222", border: "1px solid #444", color: "#fff",
        boxSizing: "border-box", marginBottom: "15px"
    },
    movesGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },

    // 하단 저장 버튼: 형광 블루 포인트
    saveBtn: {
        width: "100%", padding: "18px", backgroundColor: "#00d4ff",
        color: "#000", border: "none", borderRadius: "16px",
        fontWeight: "bold", fontSize: "16px", cursor: "pointer",
        marginTop: "20px", boxShadow: "0 5px 15px rgba(0, 212, 255, 0.3)"
    }
};