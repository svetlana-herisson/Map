export class ErrorRepository  {
    constructor(parameters) {
        this.errors = new Map([
            [1, "error"],
            [2, "error2"]
        ]);
    };

    translate(code) {
        if (!this.errors.has(code)) {
            return "Unknown error";
        } else {
            return this.errors.get(code);
        };
    };
};