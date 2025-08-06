import { EmployeeSearchPipe } from './serach-pipe-pipe';

describe('SerachPipePipe', () => {
  it('create an instance', () => {
    const pipe = new EmployeeSearchPipe();
    expect(pipe).toBeTruthy();
  });
});
