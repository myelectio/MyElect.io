import {
	Body,
	Container,
	Head,
	Heading,
	Hr,
	Html,
	Preview,
	Section,
	Text,
} from "react-email";

interface VotedPosition {
	position: string;
	candidate: string;
}

interface VoteConfirmationProps {
	recipientName: string;
	electionName: string;
	clubName: string;
	votedAt: string;
	votes: VotedPosition[];
}

export default function VoteConfirmation({
	recipientName,
	electionName,
	clubName,
	votedAt,
	votes,
}: VoteConfirmationProps) {
	return (
		<Html>
			<Head />
			<Preview>Your vote has been recorded &mdash; {electionName}</Preview>
			<Body style={body}>
				<Container style={container}>
					<Section style={header}>
						<Text style={logo}>MyElect.io</Text>
					</Section>

					<Section style={content}>
						<Section style={badge}>
							<Text style={badgeText}>✓ Vote recorded</Text>
						</Section>

						<Heading style={h1}>Your vote has been cast</Heading>
						<Text style={paragraph}>Hi {recipientName},</Text>
						<Text style={paragraph}>
							Your vote in <strong>{electionName}</strong> hosted by{" "}
							<strong>{clubName}</strong> has been successfully recorded. Thank
							you for participating.
						</Text>

						<Section style={summaryBox}>
							<Text style={summaryLabel}>Vote summary</Text>
							{votes.map(({ position, candidate }) => (
								<Section key={position} style={voteRow}>
									<Text style={positionText}>{position}</Text>
									<Text style={candidateText}>{candidate}</Text>
								</Section>
							))}
						</Section>

						<Section style={infoBox}>
							<Text style={infoLabel}>Submitted</Text>
							<Text style={infoValue}>{votedAt}</Text>
						</Section>

						<Text style={confidentialNote}>
							Your individual vote is kept confidential. This summary is for
							your records only and is not shared with the club or election
							organisers.
						</Text>
					</Section>

					<Hr style={hr} />
					<Section style={footer}>
						<Text style={footerText}>
							MyElect.io · Monash University Student Elections
						</Text>
						<Text style={footerText}>
							If you did not cast this vote, contact your club administrator
							immediately.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

VoteConfirmation.defaultProps = {
	recipientName: "Alex",
	electionName: "MSC General Elections 2025",
	clubName: "Monash Student Council",
	votedAt: "Thursday, 8 May 2025 at 3:42 PM",
	votes: [
		{ position: "President", candidate: "Jordan Lee" },
		{ position: "Vice President", candidate: "Sam Nguyen" },
		{ position: "Secretary", candidate: "Priya Sharma" },
	],
};

const body: React.CSSProperties = {
	backgroundColor: "#f8fafc",
	fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
	margin: 0,
	padding: "32px 0",
};

const container: React.CSSProperties = {
	maxWidth: "560px",
	margin: "0 auto",
	backgroundColor: "#ffffff",
	borderRadius: "8px",
	overflow: "hidden",
	boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
};

const header: React.CSSProperties = {
	backgroundColor: "#0f172a",
	padding: "24px 40px",
};

const logo: React.CSSProperties = {
	color: "#ffffff",
	fontSize: "20px",
	fontWeight: "700",
	margin: 0,
	letterSpacing: "-0.3px",
};

const content: React.CSSProperties = {
	padding: "40px 40px 32px",
};

const badge: React.CSSProperties = {
	backgroundColor: "#dcfce7",
	borderRadius: "20px",
	display: "inline-block",
	marginBottom: "20px",
	padding: "6px 14px",
};

const badgeText: React.CSSProperties = {
	color: "#16a34a",
	fontSize: "13px",
	fontWeight: "600",
	margin: 0,
};

const h1: React.CSSProperties = {
	color: "#0f172a",
	fontSize: "24px",
	fontWeight: "700",
	margin: "0 0 24px",
	letterSpacing: "-0.3px",
};

const paragraph: React.CSSProperties = {
	color: "#374151",
	fontSize: "15px",
	lineHeight: "1.6",
	margin: "0 0 16px",
};

const summaryBox: React.CSSProperties = {
	border: "1px solid #e2e8f0",
	borderRadius: "6px",
	marginBottom: "16px",
	overflow: "hidden",
};

const summaryLabel: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "11px",
	fontWeight: "600",
	letterSpacing: "0.08em",
	textTransform: "uppercase",
	margin: 0,
	padding: "12px 16px",
	backgroundColor: "#f8fafc",
	borderBottom: "1px solid #e2e8f0",
};

const voteRow: React.CSSProperties = {
	padding: "12px 16px",
	borderBottom: "1px solid #f1f5f9",
};

const positionText: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "12px",
	margin: "0 0 2px",
};

const candidateText: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "14px",
	fontWeight: "600",
	margin: 0,
};

const infoBox: React.CSSProperties = {
	backgroundColor: "#f8fafc",
	borderRadius: "6px",
	padding: "16px 20px",
	marginBottom: "20px",
};

const infoLabel: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "11px",
	fontWeight: "600",
	letterSpacing: "0.08em",
	textTransform: "uppercase",
	margin: "0 0 6px",
};

const infoValue: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "15px",
	fontWeight: "600",
	margin: 0,
};

const confidentialNote: React.CSSProperties = {
	color: "#9ca3af",
	fontSize: "12px",
	lineHeight: "1.5",
	margin: 0,
};

const hr: React.CSSProperties = {
	borderColor: "#e2e8f0",
	margin: "0",
};

const footer: React.CSSProperties = {
	padding: "24px 40px",
};

const footerText: React.CSSProperties = {
	color: "#9ca3af",
	fontSize: "12px",
	lineHeight: "1.5",
	margin: "0 0 4px",
	textAlign: "center",
};
