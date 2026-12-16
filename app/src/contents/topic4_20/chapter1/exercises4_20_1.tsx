import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>データ <InlineMath math="3, 5, 5, 7, 10" /> について、標本平均、不偏分散、標本中央値、範囲を求めよ。</p>
                    <ExerciseSolution>
                        <p>標本平均は <InlineMath math="30/5 = 6" /> である。ずれの2乗の和は <InlineMath math="9 + 1 + 1 + 1 + 16 = 28" /> だから、不偏分散は <InlineMath math="28/4 = 7" /> である。中央値は <InlineMath math="5" />、範囲は <InlineMath math="10 - 3 = 7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="X_1, \dots, X_n" /> を <InlineMath math="N(\mu, \sigma^2)" />（<InlineMath math="\mu, \sigma^2" /> は未知）からの無作為標本とする。<InlineMath math="\bar{X}" />、<InlineMath math="\bar{X} - \mu" />、<InlineMath math="\displaystyle \max_i X_i" />、<InlineMath math="\bar{X}/S" /> のうち、統計量はどれか。理由も述べよ。</p>
                    <ExerciseSolution>
                        <p>統計量は、未知のパラメータに依存しない標本の関数である。<InlineMath math="\bar{X}" />、<InlineMath math="\displaystyle \max_i X_i" />、<InlineMath math="\bar{X}/S" /> は観測値だけから計算できるので統計量である。<InlineMath math="\bar{X} - \mu" /> は未知の <InlineMath math="\mu" /> を含むので統計量ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>区間 <InlineMath math="(0,1)" /> の一様分布からの大きさ <InlineMath math="5" /> の無作為標本の最大値について、分布関数、密度関数、平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>最大値が <InlineMath math="x" /> 以下である確率は、<InlineMath math="0 < x < 1" /> で <InlineMath math="x^5" /> である。密度は <InlineMath math="5 x^4" /> で、平均は次のとおりである。</p>
                        <BlockMath math="E X_{(5)} = \int_0^1 5 x^5 \, dx = \frac{5}{6}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="X_1, \dots, X_n" /> を率 <InlineMath math="\lambda" /> の指数分布からの無作為標本とする。最小値 <InlineMath math="X_{(1)}" /> の分布を求め、<InlineMath math="n X_{(1)}" /> の分布が <InlineMath math="n" /> によらないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> で <InlineMath math="P(X_{(1)} > x) = P(X_i > x \text{ for all } i) = e^{-n \lambda x}" /> である。よって <InlineMath math="X_{(1)}" /> は率 <InlineMath math="n \lambda" /> の指数分布に従う。このとき <InlineMath math="P(n X_{(1)} > y) = e^{-\lambda y}" /> だから、<InlineMath math="n X_{(1)}" /> は率 <InlineMath math="\lambda" /> の指数分布に従い、<InlineMath math="n" /> によらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>分散 <InlineMath math="4" /> の正規母集団から大きさ <InlineMath math="16" /> の標本をとる。標本平均が母平均 <InlineMath math="\mu" /> から <InlineMath math="1" /> より大きく離れる確率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{X}" /> は <InlineMath math="N(\mu, 1/4)" /> に従うので、<InlineMath math="Z = 2 (\bar{X} - \mu)" /> は標準正規分布に従う。求める確率は <InlineMath math="P(|Z| > 2)" /> で、約 <InlineMath math="0.0455" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="Z" /> が標準正規分布に従うとき <InlineMath math="E Z^4 = 3" /> である。このことを使って、自由度 <InlineMath math="r" /> のカイ二乗分布の平均と分散を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V = Z_1^2 + \dots + Z_r^2" />（独立な標準正規変数の2乗和）とする。<InlineMath math="E Z_i^2 = 1" /> より <InlineMath math="E V = r" /> である。<InlineMath math="V(Z_i^2) = E Z^4 - 1 = 2" /> と独立性より、<InlineMath math="V(V) = 2r" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="T" /> が自由度 <InlineMath math="q > 2" /> のt分布に従うとき、<InlineMath math="E T^2" /> を求めよ。ただし、<InlineMath math="V" /> が <InlineMath math="\chi^2_q" /> に従うとき <InlineMath math="E (1/V) = 1/(q-2)" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T = Z / \sqrt{V/q}" />（<InlineMath math="Z" /> は標準正規変数で <InlineMath math="V" /> と独立）と書ける。独立性より次を得る。</p>
                        <BlockMath math="E T^2 = q \, E Z^2 \, E \frac{1}{V} = \frac{q}{q-2}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="X_1, \dots, X_n" /> は独立同分布で分散が有限とする。<InlineMath math="\bar{X}" /> と各 <InlineMath math="X_i - \bar{X}" /> が無相関であることを示せ。さらに母集団が正規分布ならば、<InlineMath math="\bar{X}" /> と <InlineMath math="(X_1 - \bar{X}, \dots, X_n - \bar{X})" /> が独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p>共通の分散を <InlineMath math="\sigma^2" /> とする。独立性より <InlineMath math="\mathrm{Cov}(\bar{X}, X_i) = \sigma^2/n" /> で、<InlineMath math="V(\bar{X}) = \sigma^2/n" /> である。よって <InlineMath math="\mathrm{Cov}(\bar{X}, X_i - \bar{X}) = 0" /> である。</p>
                        <p className="mt-2">正規の場合、ベクトル <InlineMath math="(\bar{X}, X_1 - \bar{X}, \dots, X_n - \bar{X})" /> は正規ベクトルの1次変換なので多変量正規分布に従う。前半より、共分散行列は第1成分と残りの間が <InlineMath math="0" /> のブロック対角行列である。したがって特性関数が第1成分の部分と残りの部分の積になる。特性関数は分布を決めるので、両者は独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p>母集団の分布関数 <InlineMath math="F" /> は連続で、大きさ <InlineMath math="n" /> の無作為標本の順序統計量を <InlineMath math="X_{(k)}" /> とする。<InlineMath math="F(X_{(k)})" /> がベータ分布 <InlineMath math="\mathrm{Be}(k, n-k+1)" /> に従うことを示し、<InlineMath math="E F(X_{(k)})" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は連続だから、<InlineMath math="U_i = F(X_i)" /> は区間 <InlineMath math="(0,1)" /> の一様分布に従う独立な変数である。<InlineMath math="F" /> は単調非減少なので、<InlineMath math="X_i" /> の大小の順を保つ。したがって <InlineMath math="F(X_{(k)})" /> は <InlineMath math="U_1, \dots, U_n" /> の小さい方から <InlineMath math="k" /> 番目の値である。一様分布の順序統計量は <InlineMath math="\mathrm{Be}(k, n-k+1)" /> に従う（3-7 確率論I の Theorem 4.5-2）。ベータ分布 <InlineMath math="\mathrm{Be}(a,b)" /> の平均は <InlineMath math="a/(a+b)" /> だから、次を得る。</p>
                        <BlockMath math="E F(X_{(k)}) = \frac{k}{n+1}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>区間 <InlineMath math="(0, \theta)" /> の一様分布からの大きさ <InlineMath math="n" /> の無作為標本の最大値を <InlineMath math="M_n" /> とする。<InlineMath math="n (\theta - M_n)/\theta" /> が率 <InlineMath math="1" /> の指数分布に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y_n = n (\theta - M_n)/\theta" /> とする。<InlineMath math="0 \leq y < n" /> について、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} P(Y_n > y) &= P(M_n < \theta (1 - y/n)) \\ &= (1 - y/n)^n \end{aligned}" />
                        <p className="mt-2"><InlineMath math="n \to \infty" /> で右辺は <InlineMath math="e^{-y}" /> に収束する。<InlineMath math="y < 0" /> では確率は <InlineMath math="1" /> である。よって分布関数は、すべての点で率 <InlineMath math="1" /> の指数分布の分布関数に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
