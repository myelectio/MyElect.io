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
							<InputGroupInput id="name" />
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
								<InputGroupText>
									<Skeleton className="h-3.5 w-38" />
								</InputGroupText>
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
								<InputGroupText>
									<Skeleton className="h-3.5 w-12" />
								</InputGroupText>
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
								<InputGroupText>
									<Skeleton className="h-3.5 w-12" />
								</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput id="main-campus" readOnly />
							<InputGroupAddon align="block-start">
								<InputGroupText>
									<Skeleton className="h-3.5 w-22" />
								</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field>
						<InputGroup className="h-auto">
							<InputGroupInput id="course-start-date" readOnly />
							<InputGroupAddon align="block-start">
								<InputGroupText>
									<Skeleton className="h-3.5 w-30" />
								</InputGroupText>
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
								<InputGroupText>
									<Skeleton className="h-3.5 w-13" />
								</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
				</FieldGroup>
			</main>
		</div>
	);
}
