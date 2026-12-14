interface Person {
  id: string;
  group?: string; // 'core' | 'affiliated'
  image: string;
  name: string;
  role: string;
  description: string;
}

export default Person;