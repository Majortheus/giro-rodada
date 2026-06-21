export type MatchLog = {
	log: Log[]
}

export type Log = {
	Assist?: Assist
	Kill?: Kill
	Suicide?: Suicide
	PlayerJoin?: PlayerJoin
	PlayerQuit?: PlayerQuit
	MatchStarted?: MatchStarted
	RoundEnd?: RoundEnd
	BombPlanted?: BombPlanted
	RoundStart?: RoundStart
	Restart?: Restart
}

export type Assist = {
	assisterName: string
	assisterNick: string
	assisterSide: string
	victimNick: string
	victimName: string
	victimSide: string
	killEventId: number
}

export type Kill = {
	killerName: string
	killerNick: string
	killerSide: string
	victimNick: string
	victimName: string
	victimSide: string
	weapon: string
	headShot: boolean
	eventId: number
	victimX: number
	victimY: number
	killerX: number
	killerY: number
	killerId: number
	victimId: number
	penetrated: boolean
	throughSmoke: boolean
	noScope: boolean
	killerBlind: boolean
	flasherNick?: string
	flasherSide?: string
}

export type Suicide = {
	playerName: string
	playerNick: string
	side: string
	weapon: string
}

export type PlayerJoin = {
	playerName: string
	playerNick: string
}

export type PlayerQuit = {
	playerName: string
	playerSide: string
	playerNick: string
}

export type MatchStarted = {
	map: string
}

export type RoundEnd = {
	counterTerroristScore: number
	terroristScore: number
	winner: string
	winType: string
}

export type BombPlanted = {
	playerName: string
	playerNick: string
	ctPlayers: number
	tPlayers: number
	bombSite: string
}

export type RoundStart = object

export type Restart = object
