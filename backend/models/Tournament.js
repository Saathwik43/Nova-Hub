import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const rosterMemberSchema = new Schema({
  name: { type: String, required: true },
  gameId: { type: String, required: true }
}, { _id: false });

const registeredTeamSchema = new Schema({
  _id: { type: Schema.Types.Mixed, default: () => new mongoose.Types.ObjectId() },
  teamName: { type: String, required: true },
  captainName: { type: String, required: true },
  captainEmail: { type: String, required: true },
  roster: [rosterMemberSchema], // Array of player objects
  registrationToken: { type: String, required: true },
  eligibilityDocUrl: { type: String, default: '' },
  rulesAccepted: { type: Boolean, default: true }
}, { timestamps: true });

const tournamentSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Tournament title is required'],
    trim: true
  },
  category: {
    type: String,
    enum: ['esports', 'sports', 'academic', 'racing'],
    default: 'esports'
  },
  gameName: {
    type: String,
    required: true,
    trim: true
  },
  rules: {
    type: String,
    default: 'Standard tournament rules apply.'
  },
  venueType: {
    type: String,
    enum: ['online', 'offline'],
    default: 'online'
  },
  venueDetails: {
    serverRegion: { type: String, default: '' },
    lobbyCode: { type: String, default: '' },
    physicalAddress: { type: String, default: '' },
    pinCode: { type: String, default: '' },
    stadiumHall: { type: String, default: '' },
    latitude: { type: Number, default: 0 },
    longitude: { type: Number, default: 0 },
    platform: { type: String, enum: ['PC', 'Console', 'Mobile', ''], default: '' }
  },
  format: {
    type: String,
    enum: ['single-elimination', 'double-elimination', 'round-robin', 'battle-royale-matrix'],
    default: 'single-elimination'
  },
  maxTeams: {
    type: Number,
    required: true,
    min: 2
  },
  teamSize: {
    type: Number,
    required: true,
    default: 5
  },
  prizePool: {
    type: Number,
    required: true,
    min: 0
  },
  entryFee: {
    type: Number,
    required: true,
    min: 0
  },
  prizeDistribution: {
    firstPlace: { type: Number, default: 60 },
    secondPlace: { type: Number, default: 30 },
    thirdPlace: { type: Number, default: 10 }
  },
  status: {
    type: String,
    enum: ['open', 'ongoing', 'completed'],
    default: 'open'
  },
  hostId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  registeredTeams: [registeredTeamSchema]
}, { timestamps: true });

// Pre-validate hook to format string inputs into expected object/array schemas before Mongoose validation runs
tournamentSchema.pre('validate', function (next) {
  // 1. Format venueDetails if passed as a simple string
  if (typeof this.venueDetails === 'string') {
    const stringVal = this.venueDetails;
    this.venueDetails = {
      physicalAddress: this.venueType === 'offline' ? stringVal : '',
      serverRegion: this.venueType === 'online' ? stringVal : '',
      lobbyCode: '',
      pinCode: '',
      stadiumHall: '',
      latitude: 0,
      longitude: 0,
      platform: ''
    };
  }

  // 2. Format prizeDistribution if passed as a simple string
  if (typeof this.prizeDistribution === 'string') {
    this.prizeDistribution = { firstPlace: 60, secondPlace: 30, thirdPlace: 10 };
  }

  // 3. Format registeredTeams if passed as a string or array containing strings
  if (typeof this.registeredTeams === 'string') {
    const teamStr = this.registeredTeams;
    this.registeredTeams = [{
      teamName: teamStr,
      captainName: 'Captain',
      captainEmail: 'captain@novahub.com',
      roster: [{ name: 'Captain', gameId: teamStr }],
      registrationToken: 'REG-' + Math.random().toString(36).substring(2, 9).toUpperCase()
    }];
  } else if (Array.isArray(this.registeredTeams)) {
    this.registeredTeams = this.registeredTeams.map((team, idx) => {
      if (typeof team === 'string') {
        return {
          teamName: team,
          captainName: `Captain ${idx + 1}`,
          captainEmail: `captain${idx + 1}@novahub.com`,
          roster: [{ name: `Captain ${idx + 1}`, gameId: team }],
          registrationToken: 'REG-' + Math.random().toString(36).substring(2, 9).toUpperCase()
        };
      }
      if (team && typeof team === 'object') {
        // Format roster inside team if elements are strings
        if (typeof team.roster === 'string') {
          team.roster = [{ name: team.roster, gameId: team.roster }];
        } else if (Array.isArray(team.roster)) {
          team.roster = team.roster.map(r => {
            if (typeof r === 'string') {
              return { name: r, gameId: r };
            }
            return r;
          });
        }
      }
      return team;
    });
  }

  next();
});

export default model('Tournament', tournamentSchema);

