import { Field, FieldGroup } from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupText,
} from "@/components/ui/input-group";
import { getProfile } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
	const api = await getServerApi();
	const profile = await getProfile(api);

	return (
		<div className="flex flex-col gap-y-8">
			{/* Heading */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-semibold tracking-tight mb-2">
						Profile
					</h1>
					<p className="text-sm text-muted-foreground">View your details.</p>
				</div>
			</div>
			{/* Body */}
			<main>
				<FieldGroup className="grid grid-cols-2">
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput
								id="name"
								value={`${profile.firstName} ${profile.lastName}`}
								readOnly
							/>
							<InputGroupAddon align="block-start">
								<InputGroupText>Full Name</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput id="id" value={profile.id} readOnly />
							<InputGroupAddon align="block-start">
								<InputGroupText>Monash Student ID</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput id="email" value={profile.email} readOnly />
							<InputGroupAddon align="block-start">
								<InputGroupText>Monash Email Address</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput
								id="faculty"
								value="Faculty of Information Technology"
								readOnly
							/>
							<InputGroupAddon align="block-start">
								<InputGroupText>Faculty</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput
								id="course"
								value="Bachelor of Computer Science"
								readOnly
							/>
							<InputGroupAddon align="block-start">
								<InputGroupText>Course</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					{profile.courseLocation && (
						<Field>
							<InputGroup className="h-auto">
								<InputGroupInput
									id="main-campus"
									value={profile.courseLocation}
									readOnly
								/>
								<InputGroupAddon align="block-start">
									<InputGroupText>Main Campus</InputGroupText>
								</InputGroupAddon>
							</InputGroup>
						</Field>
					)}
					{profile.courseStartDate && (
						<Field>
							<InputGroup className="h-auto">
								<InputGroupInput
									id="course-start-date"
									value={new Date(profile.courseStartDate).toDateString()}
									readOnly
								/>
								<InputGroupAddon align="block-start">
									<InputGroupText>Course Start Date</InputGroupText>
								</InputGroupAddon>
							</InputGroup>
						</Field>
					)}
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput
								id="course-start-date"
								value="International Student"
								readOnly
							/>
							<InputGroupAddon align="block-start">
								<InputGroupText>Status</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
				</FieldGroup>
			</main>
		</div>
	);
}
