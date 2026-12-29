import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { useForm } from "#/core/hooks/use-form";

function setup() {
	const onSubmit = vi.fn();
	const { result } = renderHook(() =>
		useForm({
			initialValues: { name: "", city: "Recife" },
			validate: ({ name }) => (name ? {} : { name: "Obrigatório" }),
			onSubmit,
		}),
	);
	return { form: result, onSubmit };
}

test("shows the errors instead of submitting invalid values", () => {
	const { form, onSubmit } = setup();

	act(() => form.current.submit());

	expect(form.current.errors).toEqual({ name: "Obrigatório" });
	expect(onSubmit).not.toHaveBeenCalled();
});

test("clears the error of a field when it changes, and submits valid values", () => {
	const { form, onSubmit } = setup();
	act(() => form.current.submit());

	act(() => form.current.setValue("name", "Ana"));
	expect(form.current.errors.name).toBeUndefined();

	act(() => form.current.submit());
	expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
		name: "Ana",
		city: "Recife",
	});
});
