import { ErrorRepository } from "../dealingWithErrors";

test("should return description for existing error code", () => {
    const errorRepository = new ErrorRepository();
    expect(errorRepository.translate(1)).toBe("error");
});

test('should return "Unknown error" for non-existing error code', () => {
    const errorRepository = new ErrorRepository();
    expect(errorRepository.translate(4)).toBe("Unknown error");
})