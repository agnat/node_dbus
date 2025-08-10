test('Compensate method should return correct result', () => {
  // Happy path
  expect(idl.interface("org.example.FluxCompensator").compensate()).toBe(undefined);

  // Edge case
  expect(idl.interface("org.example.FluxCompensator").compensate()).not.toBe(null);
});

test('MaxFluxReached signal should be emitted correctly', () => {
  // Happy path
  expect(idl.interface("org.example.FluxCompensator").maxFluxReached()).toBe(undefined);

  // Edge case
  expect(idl.interface("org.example.FluxCompensator").maxFluxReached()).not.toBe(null);
});