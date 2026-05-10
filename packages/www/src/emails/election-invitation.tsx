import {
	Body,
	Button,
	Container,
	Head,
	Heading,
	Hr,
	Html,
	Preview,
	Section,
	Text,
} from "react-email";

interface ElectionInvitationProps {
	recipientName: string;
	electionName: string;
	clubName: string;
	positions: string[];
	closeDate: string;
	votingUrl: string;
}

export default function ElectionInvitation({
	recipientName,
	electionName,
	clubName,
	positions,
	closeDate,
	votingUrl,
}: ElectionInvitationProps) {
	return (
		<Html>
			<Head />
			<Preview>Voting is now open — {electionName}</Preview>
			<Body style={body}>
				<Container style={container}>
					<Section style={header}>
						<Text style={logo}>MyElect.io</Text>
					</Section>

					<Section style={content}>
						<Heading style={h1}>Voting is now open</Heading>
						<Text style={paragraph}>Hi {recipientName},</Text>
						<Text style={paragraph}>
							You are eligible to vote in{" "}
							<strong>{electionName}</strong>, hosted by{" "}
							<strong>{clubName}</strong>. Cast your vote before the
							election closes.
						</Text>

						<Section style={infoBox}>
							<Text style={infoLabel}>Positions up for election</Text>
							{positions.map((position) => (
								<Text key={position} style={positionItem}>
									· {position}
								</Text>
							))}
						</Section>

						<Section style={infoBox}>
							<Text style={infoLabel}>Voting closes</Text>
							<Text style={infoValue}>{closeDate}</Text>
						</Section>

						<Button style={button} href={votingUrl}>
							Cast Your Vote
						</Button>

						<Text style={hint}>
							This link takes you directly to the voting page. You will
							need to sign in with your Monash account.
						</Text>
					</Section>

					<Hr style={hr} />
					<Section style={footer}>
						<Text style={footerText}>
							MyElect.io · Monash University Student Elections
						</Text>
						<Text style={footerText}>
							You received this email because you are a member of{" "}
							{clubName}.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

ElectionInvitation.defaultProps = {
	recipientName: "Alex",
	electionName: "MSC General Elections 2025",
	clubName: "Monash Student Council",
	positions: ["President", "Vice President", "Secretary", "Treasurer"],
	closeDate: "Friday, 9 May 2025 at 11:59 PM",
	votingUrl: "https://myelect.io/elections/123/cast",
};

const body: React.CSSProperties = {
	backgroundColor: "#f8fafc",
	fontFamily:
		"-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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

const infoBox: React.CSSProperties = {
	backgroundColor: "#f8fafc",
	borderRadius: "6px",
	padding: "16px 20px",
	marginBottom: "16px",
};

const infoLabel: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "11px",
	fontWeight: "600",
	letterSpacing: "0.08em",
	textTransform: "uppercase",
	margin: "0 0 6px",
};

const positionItem: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "14px",
	margin: "2px 0",
};

const infoValue: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "15px",
	fontWeight: "600",
	margin: 0,
};

const button: React.CSSProperties = {
	backgroundColor: "#2563eb",
	borderRadius: "6px",
	color: "#ffffff",
	display: "block",
	fontSize: "15px",
	fontWeight: "600",
	padding: "14px 24px",
	textAlign: "center",
	textDecoration: "none",
	marginTop: "24px",
	marginBottom: "16px",
};

const hint: React.CSSProperties = {
	color: "#9ca3af",
	fontSize: "12px",
	lineHeight: "1.5",
	margin: "0",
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
