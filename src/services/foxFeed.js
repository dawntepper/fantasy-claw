// 🦊 Fox's Scout Feed — Real data from MLB Stats API
// No API key required — completely free

const MLB_API = 'https://statsapi.mlb.com/api/v1';

export const REFRESH_INTERVALS = {
  injuries: 30 * 60 * 1000,
  transactions: 30 * 60 * 1000,
  games: 5 * 60 * 1000,
  gamesDraft: 2 * 60 * 1000,
};

export function isDraftDay() {
  const today = new Date().toDateString();
  return today === new Date('2026-03-14').toDateString();
}

function currentGameType() {
  return new Date() < new Date('2026-03-25') ? 'S' : 'R';
}

// Transaction modes
export const TRANSACTION_MODES = {
  FANTASY: 'fantasy',   // IL, returns, DFA, trades, FA signings
  PROSPECT: 'prospect', // Everything including assignments, outrights
};

// Fantasy-relevant transaction type codes
const FANTASY_TYPES = [
  'IL', 'MILB_IL', 'RECALL',        // Injuries + returns
  'DFA',                              // Designated for assignment
  'TRADE',                            // Trades
  'FA', 'FREE_AGENT', 'SIGN',        // Free agent signings
  'OUTRIGHTED',                       // Off 40-man
];

function isFantasyRelevant(transaction) {
  const code = transaction.typeCode ?? '';
  const desc = transaction.typeDesc ?? '';
  return FANTASY_TYPES.some(t =>
    code.toUpperCase().includes(t) || desc.toUpperCase().includes(t)
  );
}

export async function fetchInjuries() {
  try {
    const end = new Date().toISOString().split('T')[0];
    const start = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
      .toISOString().split('T')[0];
    const res = await fetch(
      `${MLB_API}/transactions?sportId=1&startDate=${start}&endDate=${end}&limit=100`
    );
    const data = await res.json();
    const ilTypes = ['IL', 'MILB_IL', 'RECALL', 'DL'];
    return (data.transactions || [])
      .filter(t => ilTypes.some(type =>
        t.typeCode?.toUpperCase().includes(type) ||
        t.typeDesc?.toUpperCase().includes(type)
      ))
      .slice(0, 10)
      .map(t => ({
        player: t.player?.fullName,
        team: t.fromTeam?.abbreviation ?? t.toTeam?.abbreviation,
        type: t.typeDesc,
        date: t.date,
        description: t.description,
      }));
  } catch (err) {
    console.error('Fox fetchInjuries error:', err);
    return [];
  }
}

export async function fetchTransactions(mode = TRANSACTION_MODES.FANTASY) {
  try {
    const end = new Date().toISOString().split('T')[0];
    const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      .toISOString().split('T')[0];
    const res = await fetch(
      `${MLB_API}/transactions?sportId=1&startDate=${start}&endDate=${end}&limit=100`
    );
    const data = await res.json();
    const all = data.transactions || [];
    const filtered = mode === TRANSACTION_MODES.FANTASY
      ? all.filter(isFantasyRelevant)
      : all;
    return filtered.slice(0, 15).map(t => ({
      player: t.player?.fullName,
      team: t.toTeam?.abbreviation ?? t.fromTeam?.abbreviation,
      type: t.typeDesc,
      description: t.description,
      date: t.date,
      isFantasyRelevant: isFantasyRelevant(t),
    }));
  } catch (err) {
    console.error('Fox fetchTransactions error:', err);
    return [];
  }
}

export async function fetchTodayGames() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const gameType = currentGameType();
    const res = await fetch(
      `${MLB_API}/schedule?sportId=1&date=${today}&gameType=${gameType}&hydrate=linescore,weather,lineups`
    );
    const data = await res.json();
    return (data.dates?.[0]?.games || []).map(g => ({
      away: g.teams.away.team.abbreviation,
      home: g.teams.home.team.abbreviation,
      awayScore: g.teams.away.score ?? '-',
      homeScore: g.teams.home.score ?? '-',
      time: g.gameDate,
      status: g.status.detailedState,
      weather: g.weather?.condition ?? 'N/A',
      temp: g.weather?.temp ?? '--',
      wind: g.weather?.wind ?? '--',
    }));
  } catch (err) {
    console.error('Fox fetchTodayGames error:', err);
    return [];
  }
}

export async function fetchAllFoxData(mode = TRANSACTION_MODES.FANTASY) {
  const [injuries, transactions, games] = await Promise.all([
    fetchInjuries(),
    fetchTransactions(mode),
    fetchTodayGames(),
  ]);
  return { injuries, transactions, games, mode, fetchedAt: new Date() };
}
