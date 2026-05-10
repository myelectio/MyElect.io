import {
	createFormHook,
	createFormHookContexts,
	formOptions,
} from "@tanstack/react-form";

const { fieldContext, formContext } = createFormHookContexts();

export const formOpts = formOptions({
	defaultValues: {
		title: "",
		description: "",
		clubId: null as string | null,
	},
});

export const { useAppForm, useTypedAppFormContext } = createFormHook({
	fieldContext,
	formContext,
	// We'll learn more about these options later
	fieldComponents: {},
	formComponents: {},
});
