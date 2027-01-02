<script>
  import { InputGroup, InputGroupInput } from '@dxd/kumo';
</script>

<InputGroup label="Email" error="Please enter a valid email address">
  <InputGroupInput placeholder="you@example.com" aria-label="Email" value="invalid-email" />
</InputGroup>
<InputGroup label="Username" description="3-20 characters, alphanumeric only" disabled>
  <InputGroupInput placeholder="Choose a username" aria-label="Username" />
</InputGroup>
<InputGroup label="Nickname" required={false} labelTooltip="Shown on your public profile">
  <InputGroupInput placeholder="What should we call you?" aria-label="Nickname" />
</InputGroup>
<InputGroup label="Bio" description="Tell us a little about yourself" error={ { message: "Bio is required", match: true } }>
  <InputGroupInput placeholder="I build things for the web" aria-label="Bio" />
</InputGroup>
