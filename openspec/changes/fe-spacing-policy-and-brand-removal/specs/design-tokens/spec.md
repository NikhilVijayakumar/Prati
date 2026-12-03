## ADDED Requirements

### Requirement: Spacing policy

The spacing tokens SHALL use a 4px base unit. Every spacing step SHALL be a multiple of 4px, and every step from `md` upward SHALL be a multiple of 8px. Only `internal` (4px) and `sm` (12px) MAY be off the 8px rhythm. This corresponds to `knowledge/concepts/visual-tokens-and-surfaces.md`.

#### Scenario: Steps stay on the grid

- **GIVEN** the exported `spacing` tokens
- **WHEN** each factor is converted to pixels (one MUI factor is 8px)
- **THEN** every value is a multiple of 4px and only `internal` and `sm` are not multiples of 8px

#### Scenario: Existing values are preserved

- **GIVEN** a consumer that uses `spacing.*`
- **WHEN** it upgrades
- **THEN** the steps remain 4, 8, 12, 16, 24, 32, 48, 64 and 96 px

### Requirement: Radius tokens

The theme layer SHALL export corner-radius tokens as pixel strings (`xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `xl` 24px, `circle` 50%), and SHALL fix `theme.shape.borderRadius` at 4px in both themes. Components SHALL NOT pass spacing factors as `borderRadius`.

#### Scenario: Radius is not derived from spacing

- **GIVEN** the components listed in the proposal
- **WHEN** their source is inspected
- **THEN** none passes a `spacing.*` token or `theme.spacing()` as `borderRadius`

### Requirement: Layout and layer tokens

The theme layer SHALL export layout tokens (maximum width, gutters of 16, 32 and 48px, a 48px section gap and a readable text measure of 60 to 75 characters) and custom layer tokens that sit below the MUI modal layer.

#### Scenario: Layout tokens are on the rhythm

- **GIVEN** the exported `layout` tokens
- **WHEN** gutters and section gap are converted to pixels
- **THEN** each is a multiple of 8px and the text measure is between 60 and 75 characters

## REMOVED Requirements

### Requirement: Third-party brand guidance in the repository

**Reason**: Prati is a general component library; brand material of another product is out of scope and must not appear in its documents, knowledge or requirements.
**Migration**: The knowledge concept `brand-context`, the five brand documents and every reference to them are deleted; design guidance continues in `docs/raw/design-system/design.md` and `knowledge/concepts/visual-design-principles.md`.
