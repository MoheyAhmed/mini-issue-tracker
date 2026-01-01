const statuses = ['Open', 'In Progress', 'Closed'];
const priorities = ['Low', 'Medium', 'High'];

export function mapPostsToIssues(posts) {
  return posts.map(post => ({
    id: post.id,
    title: post.title,
    description: post.body,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    createdAt: new Date(
      Date.now() - Math.random() * 10000000000
    ).toISOString(),
    isLocal: false,
  }));
}
