import { Field, FieldGroup } from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupText,
} from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileLoading() {
	return (
		<main className="px-5">
			<FieldGroup className="grid grid-cols-2">
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="name" readOnly />
						<InputGroupAddon align="block-start">
							<InputGroupText>
								<Skeleton className="h-3.5 w-16" />
							</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="id" readOnly />
						<InputGroupAddon align="block-start">
							<InputGroupText>
								<Skeleton className="h-3.5 w-31" />
							</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="email" readOnly />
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
						<InputGroupInput id="main-campus" readOnly />
						<InputGroupAddon align="block-start">
							<InputGroupText>Main Campus</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</Field>
				<Field>
					<InputGroup className="h-auto">
						<InputGroupInput id="course-start-date" readOnly />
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
