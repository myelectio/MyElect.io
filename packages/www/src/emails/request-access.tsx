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

interface RequestAccessProps {
	recipientName: string;
	clubName: string;
	approved: boolean;
	reason?: string;
	dashboardUrl?: string;
}

export default function RequestAccess({
	recipientName,
	clubName,
	approved,
	reason,
	dashboardUrl,
}: RequestAccessProps) {
	return (
		<Html>
			<Head />
			<Preview>
				{approved
					? `Your request to manage ${clubName} has been approved`
					: `Your request to manage ${clubName} was not approved`}
			</Preview>
			<Body style={body}>
				<Container style={container}>
					<Section style={header}>
						<Text style={logo}>MyElect.io</Text>
					</Section>

					<Section style={content}>
						<Section style={approved ? badgeApproved : badgeDenied}>
							<Text style={approved ? badgeTextApproved : badgeTextDenied}>
								{approved ? "✓ Request approved" : "✕ Request not approved"}
							</Text>
						</Section>

						<Heading style={h1}>
							{approved
								? "You now have admin access"
								: "Your request was not approved"}
						</Heading>

						<Text style={paragraph}>Hi {recipientName},</Text>

						{approved ? (
							<>
								<Text style={paragraph}>
									Your request to manage elections for{" "}
									<strong>{clubName}</strong> has been approved by a
									platform administrator. You can now create and manage
									elections for your club.
								</Text>

								<Section style={infoBox}>
									<Text style={infoLabel}>Access granted for</Text>
									<Text style={infoValue}>{clubName}</Text>
								</Section>

								{dashboardUrl && (
									<Button style={buttonApproved} href={dashboardUrl}>
										Go to Admin Dashboard
									</Button>
								)}

								<Text style={hint}>
									If you experience any issues with your access, contact
									a platform super admin.
								</Text>
							</>
						) : (
							<>
								<Text style={paragraph}>
									Your request to manage elections for{" "}
									<strong>{clubName}</strong> has been reviewed and was
									not approved at this time.
								</Text>

								{reason && (
									<Section style={reasonBox}>
										<Text style={infoLabel}>Reason provided</Text>
										<Text style={reasonText}>{reason}</Text>
									</Section>
								)}

								<Text style={paragraph}>
									If you believe this is a mistake or have additional
									information to provide, please submit a new request or
									contact a platform administrator directly.
								</Text>

								<Text style={hint}>
									You can submit a new request from the MyElect.io
									platform at any time.
								</Text>
							</>
						)}
					</Section>

					<Hr style={hr} />
					<Section style={footer}>
						<Text style={footerText}>
							MyElect.io · Monash University Student Elections
						</Text>
						<Text style={footerText}>
							This email was sent in response to your access request for{" "}
							{clubName}.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

RequestAccess.defaultProps = {
	recipientName: "Alex",
	clubName: "Monash Student Council",
	approved: true,
	reason: undefined,
	dashboardUrl: "https://myelect.io/admin",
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

const badgeApproved: React.CSSProperties = {
	backgroundColor: "#dcfce7",
	borderRadius: "20px",
	display: "inline-block",
	marginBottom: "20px",
	padding: "6px 14px",
};

const badgeDenied: React.CSSProperties = {
	backgroundColor: "#fee2e2",
	borderRadius: "20px",
	display: "inline-block",
	marginBottom: "20px",
	padding: "6px 14px",
};

const badgeTextApproved: React.CSSProperties = {
	color: "#16a34a",
	fontSize: "13px",
	fontWeight: "600",
	margin: 0,
};

const badgeTextDenied: React.CSSProperties = {
	color: "#dc2626",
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

const infoBox: React.CSSProperties = {
	backgroundColor: "#f8fafc",
	borderRadius: "6px",
	padding: "16px 20px",
	marginBottom: "24px",
};

const reasonBox: React.CSSProperties = {
	backgroundColor: "#fff7f7",
	border: "1px solid #fecaca",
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

const infoValue: React.CSSProperties = {
	color: "#1e293b",
	fontSize: "15px",
	fontWeight: "600",
	margin: 0,
};

const reasonText: React.CSSProperties = {
	color: "#374151",
	fontSize: "14px",
	lineHeight: "1.5",
	margin: 0,
};

const buttonApproved: React.CSSProperties = {
	backgroundColor: "#16a34a",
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
