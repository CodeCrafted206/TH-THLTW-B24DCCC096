import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Card, InputNumber, List, Space, Statistic, Typography, message } from 'antd';

type GuessHistoryItem = {
	id: string;
	value: number;
	result: string;
};

const MAX_TURNS = 10;

const createRandomNumber = () => Math.floor(Math.random() * 100) + 1;

const TH01B1Page: React.FC = () => {
	const [targetNumber, setTargetNumber] = useState<number>(createRandomNumber());
	const [guessValue, setGuessValue] = useState<number | null>(null);
	const [remainingTurns, setRemainingTurns] = useState<number>(MAX_TURNS);
	const [feedback, setFeedback] = useState<string>('Hãy nhập số từ 1 đến 100 để bắt đầu.');
	const [history, setHistory] = useState<GuessHistoryItem[]>([]);
	const [isFinished, setIsFinished] = useState<boolean>(false);

	const resetGame = () => {
		setTargetNumber(createRandomNumber());
		setGuessValue(null);
		setRemainingTurns(MAX_TURNS);
		setFeedback('Hãy nhập số từ 1 đến 100 để bắt đầu.');
		setHistory([]);
		setIsFinished(false);
	};

	const handleGuess = () => {
		if (guessValue === null || Number.isNaN(guessValue)) {
			message.warning('Vui lòng nhập một số từ 1 đến 100.');
			return;
		}

		if (guessValue < 1 || guessValue > 100) {
			message.warning('Số dự đoán phải nằm trong khoảng từ 1 đến 100.');
			return;
		}

		if (isFinished) {
			return;
		}

		const nextRemainingTurns = remainingTurns - 1;

		if (guessValue === targetNumber) {
			const nextFeedback = 'Chúc mừng! Bạn đã đoán đúng!';
			setFeedback(nextFeedback);
			setHistory([
				...history,
				{
					id: `guess-${Date.now()}`,
					value: guessValue,
					result: nextFeedback,
				},
			]);
			setRemainingTurns(nextRemainingTurns);
			setIsFinished(true);
			return;
		}

		const nextFeedback = guessValue < targetNumber ? 'Bạn đoán quá thấp!' : 'Bạn đoán quá cao!';
		const nextHistory = [
			...history,
			{
				id: `guess-${Date.now()}`,
				value: guessValue,
				result: nextFeedback,
			},
		];

		if (nextRemainingTurns === 0) {
			setFeedback(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
			setHistory(nextHistory);
			setRemainingTurns(0);
			setIsFinished(true);
			return;
		}

		setFeedback(nextFeedback);
		setHistory(nextHistory);
		setRemainingTurns(nextRemainingTurns);
	};

	return (
		<PageContainer
			title='TH01 - Bài 1: Trò chơi đoán số'
			content='Người chơi đoán một số ngẫu nhiên từ 1 đến 100 trong tối đa 10 lượt.'
		>
			<Card>
				<Space direction='vertical' size='large' style={{ width: '100%' }}>
					<Space size='large' wrap>
						<Statistic title='Số lượt còn lại' value={remainingTurns} />
						<Statistic title='Số lần đã đoán' value={history.length} />
					</Space>

					<Space wrap>
						<InputNumber
							min={1}
							max={100}
							value={guessValue ?? undefined}
							onChange={(value) => setGuessValue(typeof value === 'number' ? value : null)}
							placeholder='Nhập số từ 1 đến 100'
							disabled={isFinished}
						/>
						<Button type='primary' onClick={handleGuess} disabled={isFinished}>
							Đoán số
						</Button>
						<Button onClick={resetGame}>Chơi lại</Button>
					</Space>

					<Typography.Text strong>{feedback}</Typography.Text>

					<Card size='small' title='Lịch sử dự đoán'>
						{history.length === 0 ? (
							<Typography.Text type='secondary'>Chưa có lượt đoán nào.</Typography.Text>
						) : (
							<List
								dataSource={history}
								renderItem={(item, index) => (
									<List.Item>
										<Typography.Text>
											Lượt {index + 1}: Bạn đoán {item.value}. {item.result}
										</Typography.Text>
									</List.Item>
								)}
							/>
						)}
					</Card>
				</Space>
			</Card>
		</PageContainer>
	);
};

export default TH01B1Page;
