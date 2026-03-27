import { Field, FieldGroup } from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupText,
} from "@/components/ui/input-group";

export default function ProfilePage() {
	return (
		<main className="px-5">
			<FieldGroup className="grid grid-cols-2">
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput
							id="full-name"
							value="Daniel Tirwandez Putra Siahaan"
							readOnly
						/>
						<InputGroupAddon align="block-start">
							<InputGroupText>Full Name</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="student-id" value="34039805" readOnly />
						<InputGroupAddon align="block-start">
							<InputGroupText>Monash Student ID</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput
							id="email-address"
							value="dsia0002@student.monash.edu"
							readOnly
						/>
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
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="main-campus" value="Clayton" readOnly />
						<InputGroupAddon align="block-start">
							<InputGroupText>Main Campus</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput
							id="course-start-date"
							value="24 July 2023"
							readOnly
						/>
						<InputGroupAddon align="block-start">
							<InputGroupText>Course Start Date</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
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
	);
}
