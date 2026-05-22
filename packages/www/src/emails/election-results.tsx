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

interface PositionResult {
	position: string;
	winner: string;
}

interface ElectionResultsProps {
	recipientName: string;
	electionName: string;
	clubName: string;
	results: PositionResult[];
	resultsUrl: string;
}

export default function ElectionResults({
	recipientName,
	electionName,
	clubName,
	results,
	resultsUrl,
}: ElectionResultsProps) {
	return (
		<Html>
			<Head />
			<Preview>Results are in &mdash; {electionName}</Preview>
			<Body style={body}>
				<Container style={container}>
					<Section style={header}>
						<Text style={logo}>MyElect.io</Text>
					</Section>

					<Section style={content}>
						<Heading style={h1}>The results are in</Heading>
						<Text style={paragraph}>Hi {recipientName},</Text>
						<Text style={paragraph}>
							The results for <strong>{electionName}</strong> hosted by{" "}
							<strong>{clubName}</strong> have been published.
						</Text>

						<Section style={resultsBox}>
							<Text style={resultsLabel}>Elected candidates</Text>
							{results.map(({ position, winner }) => (
								<Section key={position} style={resultRow}>
									<Text style={positionText}>{position}</Text>
									<Text style={winnerText}>{winner}</Text>
								</Section>
							))}
						</Section>

						<Button style={button} href={resultsUrl}>
							View Full Results
						</Button>

						<Text style={hint}>
							Full results including vote counts and round-by-round breakdowns
							are available on MyElect.io.
						</Text>
					</Section>

					<Hr style={hr} />
					<Section style={footer}>
						<Text style={footerText}>
							MyElect.io · Monash University Student Elections
						</Text>
						<Text style={footerText}>
							You received this email because you participated in {electionName}
							.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

ElectionResults.defaultProps = {
	recipientName: "Alex",
	electionName: "MSC General Elections 2025",
	clubName: "Monash Student Council",
	results: [
		{ position: "President", winner: "Jordan Lee" },
		{ position: "Vice President", winner: "Sam Nguyen" },
		{ position: "Secretary", winner: "Priya Sharma" },
		{ position: "Treasurer", winner: "Chris Wong" },
	],
	resultsUrl: "https://myelect.io/elections/123/result",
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

const resultsBox: React.CSSProperties = {
	border: "1px solid #e2e8f0",
	borderRadius: "6px",
	marginBottom: "24px",
	overflow: "hidden",
};

const resultsLabel: React.CSSProperties = {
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

const resultRow: React.CSSProperties = {
	padding: "14px 16px",
	borderBottom: "1px solid #f1f5f9",
};

const positionText: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "12px",
	margin: "0 0 2px",
};

const winnerText: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "15px",
	fontWeight: "700",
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
	marginBottom: "16px",
};

const hint: React.CSSProperties = {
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
