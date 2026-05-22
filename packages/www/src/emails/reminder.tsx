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

interface ReminderProps {
	recipientName: string;
	electionName: string;
	clubName: string;
	hoursRemaining: number;
	closeDate: string;
	votingUrl: string;
	hasVoted: boolean;
}

export default function Reminder({
	recipientName,
	electionName,
	clubName,
	hoursRemaining,
	closeDate,
	votingUrl,
	hasVoted,
}: ReminderProps) {
	const timeLabel =
		hoursRemaining < 1
			? "Less than 1 hour"
			: hoursRemaining === 1
				? "1 hour"
				: `${hoursRemaining} hours`;

	return (
		<Html>
			<Head />
			<Preview>
				{hasVoted
					? `You've voted &mdash; ${electionName} closes soon`
					: `${timeLabel} left to vote &mdash; ${electionName}`}
			</Preview>
			<Body style={body}>
				<Container style={container}>
					<Section style={header}>
						<Text style={logo}>MyElect.io</Text>
					</Section>

					{hasVoted ? (
						<Section style={content}>
							<Heading style={h1}>You've already voted</Heading>
							<Text style={paragraph}>Hi {recipientName},</Text>
							<Text style={paragraph}>
								Just a heads-up &mdash; <strong>{electionName}</strong> hosted by{" "}
								<strong>{clubName}</strong> closes soon. You've already cast
								your vote, so you're all set.
							</Text>

							<Section style={timerBoxGreen}>
								<Text style={timerLabel}>Voting closes</Text>
								<Text style={timerValue}>{closeDate}</Text>
							</Section>

							<Text style={hint}>
								Results will be published shortly after the election closes.
							</Text>
						</Section>
					) : (
						<Section style={content}>
							<Section style={urgencyBadge}>
								<Text style={urgencyText}>⏰ {timeLabel} remaining</Text>
							</Section>

							<Heading style={h1}>Don't forget to vote</Heading>
							<Text style={paragraph}>Hi {recipientName},</Text>
							<Text style={paragraph}>
								Voting for <strong>{electionName}</strong> hosted by{" "}
								<strong>{clubName}</strong> is closing soon. Make sure your
								voice is heard.
							</Text>

							<Section style={timerBoxAmber}>
								<Text style={timerLabel}>Voting closes</Text>
								<Text style={timerValue}>{closeDate}</Text>
							</Section>

							<Button style={button} href={votingUrl}>
								Vote Now
							</Button>

							<Text style={hint}>
								You will need to sign in with your Monash account to cast your
								vote.
							</Text>
						</Section>
					)}

					<Hr style={hr} />
					<Section style={footer}>
						<Text style={footerText}>
							MyElect.io · Monash University Student Elections
						</Text>
						<Text style={footerText}>
							You received this email because you are a member of {clubName}.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

Reminder.defaultProps = {
	recipientName: "Alex",
	electionName: "MSC General Elections 2025",
	clubName: "Monash Student Council",
	hoursRemaining: 6,
	closeDate: "Friday, 9 May 2025 at 11:59 PM",
	votingUrl: "https://myelect.io/elections/123/cast",
	hasVoted: false,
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

const urgencyBadge: React.CSSProperties = {
	backgroundColor: "#fef3c7",
	borderRadius: "20px",
	display: "inline-block",
	marginBottom: "20px",
	padding: "6px 14px",
};

const urgencyText: React.CSSProperties = {
	color: "#92400e",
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

const timerBoxAmber: React.CSSProperties = {
	backgroundColor: "#fffbeb",
	border: "1px solid #fde68a",
	borderRadius: "6px",
	padding: "16px 20px",
	marginBottom: "24px",
};

const timerBoxGreen: React.CSSProperties = {
	backgroundColor: "#f0fdf4",
	border: "1px solid #bbf7d0",
	borderRadius: "6px",
	padding: "16px 20px",
	marginBottom: "24px",
};

const timerLabel: React.CSSProperties = {
	color: "#6b7280",
	fontSize: "11px",
	fontWeight: "600",
	letterSpacing: "0.08em",
	textTransform: "uppercase",
	margin: "0 0 6px",
};

const timerValue: React.CSSProperties = {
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
