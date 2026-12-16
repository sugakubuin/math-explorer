import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>強度 <InlineMath math="2" /> のポアソン過程 <InlineMath math="N(t)" /> について、<InlineMath math="\mathbb{P}(N(3) = 4)" /> と <InlineMath math="\mathbb{P}(N(1) = 0, N(3) = 4)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N(3)" /> はパラメータ <InlineMath math="6" /> のポアソン分布に従うので、<InlineMath math="\mathbb{P}(N(3) = 4) = 6^4 e^{-6}/4! = 54 e^{-6}" /> である。後者は、独立な増分 <InlineMath math="N(1)" /> と <InlineMath math="N(3) - N(1)" /> に分けて</p>
                        <BlockMath math="e^{-2} \cdot \frac{4^4 e^{-4}}{4!} = \frac{32}{3} e^{-6}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>部品の寿命は区間 <InlineMath math="[2, 6]" /> の一様分布に従い、壊れるたびに費用 <InlineMath math="100" /> で新品に交換する。単位時間あたりの交換回数と費用の、長時間の極限を求めよ。</p>
                    <ExerciseSolution>
                        <p>平均寿命は <InlineMath math="4" /> である。再生の大数の法則（Theorem 6.2-1）より、単位時間あたりの交換回数は確率1で <InlineMath math="1/4" /> に収束する。費用は、再生報酬定理（Theorem 6.2-2）より <InlineMath math="100/4 = 25" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>到着率 <InlineMath math="\lambda = 3" />、対応率 <InlineMath math="\mu = 5" /> の M/M/1 待ち行列で、定常状態における空である確率、系内の客の平均数、平均滞在時間を求めよ。</p>
                    <ExerciseSolution>
                        <p>利用率は <InlineMath math="\rho = 3/5" /> である。空である確率は <InlineMath math="1 - \rho = 2/5" />、平均の客の数は <InlineMath math="\rho/(1-\rho) = 3/2" /> である（Theorem 6.5-1）。平均滞在時間は <InlineMath math="1/(\mu - \lambda) = 1/2" /> である（Theorem 6.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>3台の機械があり、稼働中の各機械は速さ <InlineMath math="1" /> で故障し、修理工は1人で、速さ <InlineMath math="3" /> で1台ずつ直す。故障中の台数の定常分布と平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>故障中の台数は出生死滅過程で、出生率は <InlineMath math="3, 2, 1" />、死亡率はすべて <InlineMath math="3" /> である。比の積は <InlineMath math="1, 1, 2/3, 2/9" /> で、和は <InlineMath math="26/9" /> である（Theorem 6.4-1）。よって</p>
                        <BlockMath math="\pi = \Bigl( \frac{9}{26}, \frac{9}{26}, \frac{6}{26}, \frac{2}{26} \Bigr)" />
                        <p className="mt-2">である。平均は <InlineMath math="(9 + 12 + 6)/26 = 27/26" /> 台である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>回線が <InlineMath math="3" /> 本の損失系で、呼の到着率と通話の終了率の比が <InlineMath math="a = 2" /> とする。到着した呼が失われる確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>定常分布は <InlineMath math="a^n/n!" />（<InlineMath math="n = 0, 1, 2, 3" />）に比例し、値は <InlineMath math="1, 2, 2, 4/3" />、和は <InlineMath math="19/3" /> である。到着した呼は定常分布を見るので、失われる確率はアーランのB公式より</p>
                        <BlockMath math="B = \frac{4/3}{19/3} = \frac{4}{19}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p>到着率 <InlineMath math="3" />、各窓口の対応率 <InlineMath math="2" /> の M/M/2 待ち行列について、到着した客が待つ確率、平均の待ち人数、平均の待ち時間を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = 3/2" />、<InlineMath math="\rho = 3/4" /> である。<InlineMath math="\pi_0" /> の逆数は <InlineMath math="1 + 3/2 + (9/8)/(1 - 3/4) = 7" /> だから、<InlineMath math="\pi_0 = 1/7" /> である。待つ確率は</p>
                        <BlockMath math="C = \frac{9}{8} \cdot \frac{1/7}{1/4} = \frac{9}{14}" />
                        <p className="mt-2">である（Theorem 6.6-1）。平均の待ち人数は <InlineMath math="L_q = C \rho/(1-\rho) = 27/14" /> で、待ち列にリトルの公式を適用すると、平均の待ち時間は <InlineMath math="L_q/3 = 9/14" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>到着率 <InlineMath math="1/2" /> の M/G/1 待ち行列で、対応時間が区間 <InlineMath math="[0, 2]" /> の一様分布に従うとする。定常状態の平均の客の数と平均滞在時間を求め、対応時間が常に <InlineMath math="1" /> の場合と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{E}[S] = 1" />、<InlineMath math="\mathbb{E}[S^2] = 4/3" />、<InlineMath math="\rho = 1/2" /> である。ポラチェック・ヒンチンの公式（Theorem 6.6-3）より</p>
                        <BlockMath math="L = \frac12 + \frac{(1/4)(4/3)}{2 \cdot (1/2)} = \frac56" />
                        <p className="mt-2">である。平均滞在時間はリトルの公式より <InlineMath math="L/\lambda = 5/3" /> である。対応時間が常に <InlineMath math="1" /> なら <InlineMath math="\mathbb{E}[S^2] = 1" /> で、<InlineMath math="L = 3/4" />、滞在時間は <InlineMath math="3/2" /> となり、ばらつきがないほうが小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="E_1, \ldots, E_m" /> を独立で、<InlineMath math="E_i" /> が強度 <InlineMath math="a_i" /> の指数分布に従う確率変数とする。<InlineMath math="a = a_1 + \cdots + a_m" />、<InlineMath math="\displaystyle T = \min_i E_i" /> とおく。最小値をとる番号が <InlineMath math="i" /> で <InlineMath math="T > t" /> となる確率が <InlineMath math="(a_i/a) e^{-at}" /> であることを証明し、<InlineMath math="T" /> の分布と、<InlineMath math="T" /> と番号の独立性を示せ。</p>
                    <ExerciseSolution>
                        <p>指数分布は密度をもち独立だから、最小値が2つの番号で同時にとられる確率は <InlineMath math="0" /> である。番号が <InlineMath math="i" /> で <InlineMath math="T > t" /> となる事象は、<InlineMath math="E_i > t" /> かつ他のすべての <InlineMath math="j" /> で <InlineMath math="E_j > E_i" /> となることである。<InlineMath math="E_i = s" /> で条件付けると</p>
                        <BlockMath math="\int_t^{\infty} a_i e^{-a_i s} \prod_{j \neq i} e^{-a_j s} \, ds" />
                        <p className="mt-2">となる。被積分関数は <InlineMath math="a_i e^{-as}" /> だから、値は <InlineMath math="(a_i/a) e^{-at}" /> である。</p>
                        <p className="mt-2"><InlineMath math="i" /> について和をとると <InlineMath math="\mathbb{P}(T > t) = e^{-at}" /> で、<InlineMath math="T" /> は強度 <InlineMath math="a" /> の指数分布に従う。<InlineMath math="t = 0" /> とすると、番号が <InlineMath math="i" /> となる確率は <InlineMath math="a_i/a" /> である。よって求めた確率は <InlineMath math="\mathbb{P}(T > t)" /> と番号の確率の積で、両者は独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>非負整数上で、出生率が一定の <InlineMath math="\lambda" />、死亡率が <InlineMath math="0" /> の出生死滅過程を <InlineMath math="0" /> から出発させる。状態確率 <InlineMath math="p_n(t)" /> の微分方程式の解がただ一つで、次で与えられることを証明せよ。</p>
                    <BlockMath math="p_n(t) = e^{-\lambda t} \frac{(\lambda t)^n}{n!}" />
                    <ExerciseSolution>
                        <p>方程式は <InlineMath math="p_0' = -\lambda p_0" /> と、<InlineMath math="n \geq 1" /> の <InlineMath math="p_n' = \lambda p_{n-1} - \lambda p_n" /> で（Proposition 6.4-1）、初期条件は <InlineMath math="p_0(0) = 1" />、他は <InlineMath math="0" /> である。<InlineMath math="r_n(t) = e^{\lambda t} p_n(t)" /> とおくと</p>
                        <BlockMath math="r_0' = 0, \quad r_n' = \lambda r_{n-1} \; (n \geq 1)" />
                        <p className="mt-2">となる。初期条件より <InlineMath math="r_0 = 1" /> である。<InlineMath math="r_{n-1}(t) = (\lambda t)^{n-1}/(n-1)!" /> とすると</p>
                        <BlockMath math="r_n(t) = \int_0^t \lambda \, r_{n-1}(s) \, ds = \frac{(\lambda t)^n}{n!}" />
                        <p className="mt-2">である。各段階で解は積分によりただ一つに定まるので、帰納法により主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>再生過程の間隔 <InlineMath math="\tau_i" /> は正の値をとる独立同分布列とする。<InlineMath math="r = \mathbb{E}[e^{-\tau_1}]" /> とおくと <InlineMath math="r < 1" /> であることを示し、すべての <InlineMath math="t \geq 0" /> で次が成り立つことを証明せよ。</p>
                    <BlockMath math="m(t) = \mathbb{E}[N(t)] \leq \frac{e^{t} r}{1 - r}" />
                    <ExerciseSolution>
                        <p><InlineMath math="\tau_1 > 0" /> だから <InlineMath math="e^{-\tau_1} < 1" /> がつねに成り立つ。よって <InlineMath math="1 - e^{-\tau_1}" /> は正の確率変数で、期待値も正である。したがって <InlineMath math="r < 1" /> である。</p>
                        <p className="mt-2"><InlineMath math="N(t)" /> は、<InlineMath math="S_n \leq t" /> となる <InlineMath math="n \geq 1" /> の個数だから、単調収束定理より</p>
                        <BlockMath math="m(t) = \sum_{n=1}^{\infty} \mathbb{P}(S_n \leq t)" />
                        <p className="mt-2">である。<InlineMath math="S_n \leq t" /> の上では <InlineMath math="e^{t - S_n} \geq 1" /> だから、独立性より</p>
                        <BlockMath math="\mathbb{P}(S_n \leq t) \leq \mathbb{E}[e^{t - S_n}] = e^{t} r^n" />
                        <p className="mt-2">となる。<InlineMath math="n \geq 1" /> について足し合わせれば主張を得る。特に <InlineMath math="m(t)" /> は有限である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
