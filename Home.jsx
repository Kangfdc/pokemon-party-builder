import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TOTAL_POKEMONS = 1025;

function Home() {
    const [allPokemons, setAllPokemons] = useState([]);
    const [parties, setParties] = useState(() => JSON.parse(localStorage.getItem("parties")) || [{ name: "기본 파티", pokemon: [] }]);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [newPartyName, setNewPartyName] = useState("");
    const [search, setSearch] = useState("");
    const [koreanNames, setKoreanNames] = useState({});
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const currentParty = parties[selectedIdx];

    // 파티 삭제 기능 추가
    const deleteParty = (idxToDelete) => {
        if (parties.length === 1) return alert("최소 하나의 파티는 있어야 합니다.");
        const updated = parties.filter((_, i) => i !== idxToDelete);
        setParties(updated);
        localStorage.setItem("parties", JSON.stringify(updated));
        if (selectedIdx >= updated.length) setSelectedIdx(0);
    };

    useEffect(() => {
        setLoading(true);
        axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${TOTAL_POKEMONS}`)
            .then((res) => { setAllPokemons(res.data.results); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (allPokemons.length === 0) return;
        const loadNames = async () => {
            const batchSize = 40;
            let loaded = {};
            for (let i = 0; i < allPokemons.length; i += batchSize) {
                const chunk = allPokemons.slice(i, i + batchSize);
                await Promise.all(chunk.map(async (p) => {
                    const id = p.url.split("/")[6];
                    try {
                        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
                        loaded[p.name] = res.data.names.find(n => n.language.name === "ko")?.name || p.name;
                    } catch { loaded[p.name] = p.name; }
                }));
                setKoreanNames(prev => ({ ...prev, ...loaded }));
                await new Promise(r => setTimeout(r, 50));
            }
        };
        loadNames();
    }, [allPokemons]);

    const addParty = () => {
        if (!newPartyName.trim()) return alert("파티 이름을 입력하세요.");
        const updated = [...parties, { name: newPartyName, pokemon: [] }];
        setParties(updated);
        localStorage.setItem("parties", JSON.stringify(updated));
        setNewPartyName("");
    };

    const addPokemonToParty = (pokemon) => {
        if (currentParty.pokemon.length >= 6) return alert("파티는 6마리까지입니다.");
        const updated = [...parties];
        updated[selectedIdx].pokemon.push({
            name: pokemon.name,
            koreanName: koreanNames[pokemon.name] || pokemon.name,
            id: pokemon.url.split("/")[6]
        });
        setParties(updated);
        localStorage.setItem("parties", JSON.stringify(updated));
    };

    const removePokemon = (pName) => {
        const updated = [...parties];
        updated[selectedIdx].pokemon = updated[selectedIdx].pokemon.filter(p => p.name !== pName);
        setParties(updated);
        localStorage.setItem("parties", JSON.stringify(updated));
    };

    const filtered = allPokemons.filter(p => {
        const id = p.url.split("/")[6];
        const ko = koreanNames[p.name] || "";
        return p.name.includes(search.toLowerCase()) || id === search || ko.includes(search);
    });

    return (
        <div style={styles.container}>
            <h1 style={{ textAlign: "center" }}>Pokemon Champions</h1>

            {/* 파티 관리 섹션 (삭제 기능 포함) */}
            <div style={styles.section}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3>📂 파티 관리</h3>
                    <button onClick={() => deleteParty(selectedIdx)} style={{ ...styles.deleteBtn, position: "relative", top: 0, right: 0, color: "#ff4444", fontSize: "12px", fontWeight: "bold" }}>
                        🗑️ 현재 파티 삭제
                    </button>
                </div>
                <select onChange={(e) => setSelectedIdx(Number(e.target.value))} value={selectedIdx} style={styles.select}>
                    {parties.map((p, i) => <option key={i} value={i}>{p.name}</option>)}
                </select>
                <div style={{ marginTop: "10px", display: "flex", gap: "5px" }}>
                    <input value={newPartyName} onChange={(e) => setNewPartyName(e.target.value)} placeholder="새 파티 이름" style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "1px solid #444", backgroundColor: "#2c2c2c", color: "#fff" }} />
                    <button onClick={addParty} style={styles.addBtn}>추가</button>
                </div>
            </div>

            <div style={styles.dashboardSection}>
                <h2>🛡️ {currentParty.name} ({currentParty.pokemon.length}/6)</h2>
                <div style={styles.partyGrid}>
                    {Array.from({ length: 6 }).map((_, i) => {
                        const p = currentParty.pokemon[i];
                        if (!p) return <div key={i} style={styles.emptyCard}>+</div>;
                        return (
                            <div key={i} style={styles.partyCard}>
                                <button onClick={() => removePokemon(p.name)} style={styles.deleteBtn}>❌</button>
                                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} style={styles.partySprite} />
                                <div>
                                    <h4>{p.koreanName}</h4>
                                    <button onClick={() => navigate(`/pokemon/${p.name}`)} style={styles.settingBtn}>세팅 변경</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div style={styles.searchSection}>
                <input placeholder="포켓몬 검색..." value={search} onChange={e => setSearch(e.target.value)} style={styles.searchInput} />
                <div style={styles.pokedexGrid}>
                    {filtered.map(p => (
                        <div key={p.name} style={styles.pokedexCard}>
                            <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.url.split("/")[6]}.png`} style={{ width: "60px" }} />
                            <p style={{ fontSize: "12px" }}>{koreanNames[p.name] || p.name}</p>
                            <button onClick={() => addPokemonToParty(p)} style={styles.addBtn}>등록</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { maxWidth: "1000px", margin: "0 auto", padding: "20px", fontFamily: "'Pretendard', sans-serif", backgroundColor: "#121212", color: "#e0e0e0", minHeight: "100vh" },
    section: { backgroundColor: "#1e1e1e", padding: "20px", borderRadius: "16px", marginBottom: "20px", border: "1px solid #333", boxShadow: "0 4px 12px rgba(0,0,0,0.5)" },
    select: { width: "100%", padding: "12px", borderRadius: "8px", backgroundColor: "#2c2c2c", color: "#fff", border: "1px solid #444", fontSize: "16px" },
    addBtn: { padding: "10px 20px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
    dashboardSection: { backgroundColor: "#1e1e1e", padding: "25px", borderRadius: "20px", border: "1px solid #333", marginBottom: "30px" },
    partyGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" },
    partyCard: { display: "flex", alignItems: "center", backgroundColor: "#252525", padding: "15px", borderRadius: "12px", border: "1px solid #444", position: "relative" },
    emptyCard: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "2px dashed #444", borderRadius: "12px", height: "120px", color: "#555" },
    partySprite: { width: "80px", height: "80px", backgroundColor: "#333", borderRadius: "50%", marginRight: "15px" },
    deleteBtn: { position: "absolute", top: "10px", right: "10px", background: "none", border: "none", cursor: "pointer", color: "#ff4444" },
    settingBtn: { marginTop: "10px", width: "100%", padding: "8px", backgroundColor: "#333", color: "#00d4ff", border: "1px solid #00d4ff", borderRadius: "6px", cursor: "pointer" },
    searchInput: { width: "100%", padding: "15px", borderRadius: "12px", backgroundColor: "#1e1e1e", border: "1px solid #444", color: "#fff", fontSize: "16px" },
    pokedexGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: "15px", marginTop: "20px" },
    pokedexCard: { backgroundColor: "#1e1e1e", border: "1px solid #333", borderRadius: "12px", padding: "15px", textAlign: "center", transition: "transform 0.2s" }
};
export default Home;