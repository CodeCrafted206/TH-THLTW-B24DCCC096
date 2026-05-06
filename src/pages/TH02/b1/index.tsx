import React, { useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Card, List, Space, Statistic, Tag, Typography } from 'antd';

type ChoiceType = 'Kéo' | 'Búa' | 'Bao';
type MatchResultType = 'Thắng' | 'Thua' | 'Hòa';

type HistoryItem = {
	id: string;
	playerChoice: ChoiceType;
	computerChoice: ChoiceType;
	result: MatchResultType;
};

const choices: ChoiceType[] = ['Kéo', 'Búa', 'Bao'];

const getRandomChoice = (): ChoiceType => {
	const randomIndex = Math.floor(Math.random() * choices.length);
	return choices[randomIndex];
};

const getMatchResult = (playerChoice: ChoiceType, computerChoice: ChoiceType): MatchResultType => {
	if (playerChoice === computerChoice) {
		return 'Hòa';
	}

	if (
		(playerChoice === 'Kéo' && computerChoice === 'Bao') ||
		(playerChoice === 'Búa' && computerChoice === 'Kéo') ||
		(playerChoice === 'Bao' && computerChoice === 'Búa')
	) {
		return 'Thắng';
	}

	return 'Thua';
};

const TH02B1Page: React.FC = () => {
	const [playerChoice, setPlayerChoice] = useState<ChoiceType | null>(null);
	const [computerChoice, setComputerChoice] = useState<ChoiceType | null>(null);
	const [result, setResult] = useState<MatchResultType | null>(null);
	const [history, setHistory] = useState<HistoryItem[]>([]);

	const winCount = useMemo(() => history.filter((item) => item.result === 'Thắng').length, [history]);
	const loseCount = useMemo(() => history.filter((item) => item.result === 'Thua').length, [history]);
	const drawCount = useMemo(() => history.filter((item) => item.result === 'Hòa').length, [history]);

	const handlePlay = (selectedChoice: ChoiceType) => {
		const nextComputerChoice = getRandomChoice();
		const nextResult = getMatchResult(selectedChoice, nextComputerChoice);

		setPlayerChoice(selectedChoice);
		setComputerChoice(nextComputerChoice);
		setResult(nextResult);
		setHistory([
			{
				id: `match-${Date.now()}`,
				playerChoice: selectedChoice,
				computerChoice: nextComputerChoice,
				result: nextResult,
			},
			...history,
		]);
	};

	const getResultColor = (value: MatchResultType) => {
		if (value === 'Thắng') {
			return 'success';
		}
		if (value === 'Thua') {
			return 'error';
		}
		return 'default';
	};

	return (
		<PageContainer
			title='TH02 - Bài 1: Trò chơi Oẳn Tù Tì'
			content='Người chơi chọn Kéo, Búa hoặc Bao, máy tính chọn ngẫu nhiên và hệ thống hiển thị kết quả từng ván.'
		>
			<Space direction='vertical' size='large' style={{ width: '100%' }}>
				<Space size='large' wrap>
					<Statistic title='Số ván thắng' value={winCount} />
					<Statistic title='Số ván thua' value={loseCount} />
					<Statistic title='Số ván hòa' value={drawCount} />
				</Space>

				<Card title='Chọn lượt chơi'>
					<Space wrap>
						{choices.map((item) => (
							<Button key={item} type='primary' onClick={() => handlePlay(item)}>
								{item}
							</Button>
						))}
					</Space>
				</Card>

				<Card title='Kết quả ván hiện tại'>
					{result ? (
						<Space direction='vertical'>
							<Typography.Text>Bạn chọn: {playerChoice}</Typography.Text>
							<Typography.Text>Máy chọn: {computerChoice}</Typography.Text>
							<Tag color={getResultColor(result)}>{result}</Tag>
						</Space>
					) : (
						<Typography.Text type='secondary'>Hãy chọn Kéo, Búa hoặc Bao để bắt đầu.</Typography.Text>
					)}
				</Card>

				<Card title='Lịch sử kết quả'>
					{history.length === 0 ? (
						<Typography.Text type='secondary'>Chưa có ván đấu nào.</Typography.Text>
					) : (
						<List
							dataSource={history}
							renderItem={(item, index) => (
								<List.Item>
									<Space wrap>
										<Typography.Text>
											Ván {history.length - index}: Bạn chọn {item.playerChoice}, máy chọn {item.computerChoice}.
										</Typography.Text>
										<Tag color={getResultColor(item.result)}>{item.result}</Tag>
									</Space>
								</List.Item>
							)}
						/>
					)}
				</Card>
			</Space>
		</PageContainer>
	);
};

export default TH02B1Page;
