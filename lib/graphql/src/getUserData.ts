import { meta } from "@/config/metadata";
import { requestGraphql } from "@/lib/graphql/src/requestGraphql";

interface GraphqlResponse {
  data: {
    user: {
      repositories: {
        totalCount: number;
        totalDiskUsage: number;
        edges: {
          node: {
            id: string;
            stargazerCount: number;
            forkCount: number;
          };
        }[];
      };
      followers: {
        totalCount: number;
      };
      starredRepositories: {
        totalCount: number;
      };
    } | null;
  };
}

export async function GetUserData(): Promise<{
  userFollowers: number;
  userStarredRepos: number;
  userStars: number;
  userForks: number;
  userPublicRepositoriesCount: number;
  userPublicRepositoriesDiskUsage: number;
}> {
  const response: GraphqlResponse = await requestGraphql(
    `
    query($username: String!) {
      user(login: $username) {
        repositories(
          isFork: false
          isLocked: false
          privacy: PUBLIC
          last: 100
          orderBy: {field: STARGAZERS, direction: DESC}
          ownerAffiliations: OWNER
        ) {
          totalCount
          totalDiskUsage
          edges {
            node {
              ... on Repository {
                id
                stargazerCount
                forkCount
              }
            }
          }
        }
        followers {
          totalCount
        }
        starredRepositories {
          totalCount
        }
      }
    }
    `,
    {
      username: meta.accounts.github.username,
    }
  );

  const user = response?.data?.user;

  if (!user) {
    throw new Error("User data not found");
  }

  const { followers, starredRepositories, repositories } = user;

  const stars = repositories.edges.reduce((sum, { node }) => sum + node.stargazerCount, 0);
  const forks = repositories.edges.reduce((sum, { node }) => sum + node.forkCount, 0);

  return {
    userFollowers: followers.totalCount,
    userStarredRepos: starredRepositories.totalCount,
    userStars: stars,
    userForks: forks,
    userPublicRepositoriesCount: repositories.totalCount,
    userPublicRepositoriesDiskUsage: repositories.totalDiskUsage,
  };
}
