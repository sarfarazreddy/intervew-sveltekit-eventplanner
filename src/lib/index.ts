export async function registerFluent() {
	const {
		provideFluentDesignSystem,
		fluentButton,
		fluentTextField,
		fluentTextArea,
		fluentCard,
        
		fluentDialog,
		fluentProgressRing,
		fluentDataGrid,
		fluentDataGridCell,
		fluentDataGridRow
	} = await import('@fluentui/web-components');

	provideFluentDesignSystem().register(
		fluentButton(),
		fluentTextField(),
		fluentTextArea(),
		fluentCard(),
		fluentDialog(),
		fluentProgressRing(),
		fluentDataGridCell(),   // ✅ REQUIRED
		fluentDataGridRow(),
		fluentDataGrid()
	);
}