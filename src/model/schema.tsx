enum UserRole {Committee, Voter}
enum ElectionStatus {Upcoming, Active, Closed}

class User{
    constructor(
        public user_id: number,
        public user_email: string,
        public user_firstname: string,
        public user_lastname: string,
        public user_created_at: Date,
    ){}
}

class Election{
    constructor(
        public election_id: number,
        public election_title: string,
        public election_desc: string,
        public election_starttime: Date,
        public election_endtime: Date,
        public election_status: ElectionStatus,
        public election_created_by: number,
        public election_created_at: Date,
        public election_candidates: ElectionCandidate,
        public election_members: ElectionMember[],
    ){}
}

class ElectionPosition{
    constructor(
        public position_id: number,
        public election_id: number,
        public position_title: string,
    ){}
}

class ElectionMember {
    constructor(
        public election_id: number,
        public user_id: number,
        public user_role: UserRole,
    ){}
}

class ElectionCandidate{
    constructor(
        public candidate_id: number,
        public election_id: number,
        public position_id: number,
        public user_id: number,
        public candidate_manifesto: string,
    ){}
}

class VotingToken{
    constructor(
        public token_id: number,
        public voter_id: number,
        public election_id: number,
        public token_hash: string,
        public token_used: boolean = false,
    ){}
}

class Vote{
    constructor(
        public vote_id: number,
        public token_hash: string,
        public election_id: number,
        public position_id: number,
        public candidate_id: number,
        public voted_at: Date,
    ){}
}