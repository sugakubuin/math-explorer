import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>2つの確率過程について、一方が他方の修正であることと、両者が区別できないことの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>各時刻 <InlineMath math="t" /> で <InlineMath math="P(X_t = Y_t) = 1" /> のとき、<InlineMath math="Y" /> は <InlineMath math="X" /> の修正である。確率 <InlineMath math="1" /> の事象の上で、すべての <InlineMath math="t" /> について同時に <InlineMath math="X_t = Y_t" /> のとき、区別できないという（Definition 1.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>有限次元分布の族が一貫性をもつための2つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>第1に、時刻の順番を入れ替え、集合の座標も同じように入れ替えても値が変わらないこと。第2に、<InlineMath math="\mu_{t_1 \ldots t_{n+1}}(B \times \mathbb{R}) = \mu_{t_1 \ldots t_n}(B)" /> が成り立つことである（Definition 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>停止時刻の定義を述べ、ランダムウォークについて停止時刻でない時刻の例を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="t" /> で <InlineMath math="\{ \tau \leq t \} \in \mathcal{F}_t" /> となる <InlineMath math="[0, \infty]" /> 値の確率変数 <InlineMath math="\tau" /> を停止時刻という（Definition 1.4-3）。</p>
                        <p className="mt-2">たとえば、時刻 <InlineMath math="10" /> までで最後に原点にいる時刻は、後の動きを見ないと決まらないので停止時刻ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>対称なランダムウォーク <InlineMath math="S_n" /> について、<InlineMath math="(S_1, S_3)" /> の分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_1 = \pm 1" /> は確率 <InlineMath math="1/2" /> ずつである。<InlineMath math="S_3 - S_1 = \xi_2 + \xi_3" /> は <InlineMath math="S_1" /> と独立で、<InlineMath math="2, 0, -2" /> を確率 <InlineMath math="1/4, 1/2, 1/4" /> でとる。したがって点 <InlineMath math="(1, 3), (1, 1), (1, -1)" /> の確率は <InlineMath math="1/8, 1/4, 1/8" /> である。<InlineMath math="(-1, 1), (-1, -1), (-1, -3)" /> も同じく <InlineMath math="1/8, 1/4, 1/8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="Z" /> を標準正規変数とし、<InlineMath math="X_t = tZ" /> とする。<InlineMath math="X" /> がガウス過程であることを示し、共分散関数を求めて、それが半正定値であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(X_{t_1}, \ldots, X_{t_n})" /> は <InlineMath math="Z" /> の1次変換だからガウスベクトルである（Definition 1.2-2）。共分散は <InlineMath math="E[stZ^2] = st" /> である。任意の実数 <InlineMath math="a_i" /> について</p>
                        <BlockMath math="\sum_{i,j} a_i a_j t_i t_j = \Big( \sum_i a_i t_i \Big)^2 \geq 0" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>過程 <InlineMath math="X" /> が、すべての <InlineMath math="s, t \in [0,1]" /> で <InlineMath math="E|X_t - X_s|^4 \leq 3 |t-s|^2" /> を満たすとする。どの指数のヘルダー連続な修正が存在するといえるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = 4" />、<InlineMath math="1 + \beta = 2" /> だから <InlineMath math="\beta = 1" /> である。コルモゴロフの連続性定理より、任意の <InlineMath math="\gamma < 1/4" /> について、指数 <InlineMath math="\gamma" /> のヘルダー連続な修正が存在する（Theorem 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\xi_1, \xi_2, \ldots" /> を独立同分布で2乗可積分とし、<InlineMath math="X_n = \xi_1 + \cdots + \xi_n" /> とする。<InlineMath math="m = E\xi_1" />、<InlineMath math="q = E\xi_1^2" /> とおいて、<InlineMath math="E[X_{n+1}^2 \mid \mathcal{F}_n]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_{n+1}^2 = X_n^2 + 2 X_n \xi_{n+1} + \xi_{n+1}^2" /> で、<InlineMath math="\xi_{n+1}" /> は <InlineMath math="\mathcal{F}_n" /> と独立である。したがって</p>
                        <BlockMath math="E[X_{n+1}^2 \mid \mathcal{F}_n] = X_n^2 + 2 m X_n + q" />
                        <p className="mt-2">となり、<InlineMath math="X_n" /> だけの関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="[0,1]" /> を添字とする過程 <InlineMath math="X, Y" /> の道がすべて右連続で、有限次元分布が一致するとする。任意の実数 <InlineMath math="c" /> について、<InlineMath math="\displaystyle \sup_t X_t \leq c" /> となる確率と <InlineMath math="\displaystyle \sup_t Y_t \leq c" /> となる確率が等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> を <InlineMath math="[0,1]" /> の有理数と <InlineMath math="1" /> からなる集合とする。右連続性より、道の上限は <InlineMath math="D" /> 上の上限に等しい。<InlineMath math="D = \{ d_1, d_2, \ldots \}" /> と並べると</p>
                        <BlockMath math="\{ \sup_t X_t \leq c \} = \bigcap_{n} \{ X_{d_1} \leq c, \ldots, X_{d_n} \leq c \}" />
                        <p className="mt-2">となる。右辺は減少列の共通部分だから、確率は各項の確率の極限である。各項の確率は有限次元分布だけで決まるので、<InlineMath math="Y" /> の対応する値と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p>停止時刻の列 <InlineMath math="\tau_n" /> について、<InlineMath math="\displaystyle \sup_n \tau_n" /> は停止時刻であることを示せ。さらにフィルトレーションが右連続ならば、<InlineMath math="\displaystyle \inf_n \tau_n" /> も停止時刻であることを示せ。</p>
                    <ExerciseSolution>
                        <p>上限については</p>
                        <BlockMath math="\{ \sup_n \tau_n \leq t \} = \bigcap_n \{ \tau_n \leq t \}" />
                        <p className="mt-2">で、右辺は <InlineMath math="\mathcal{F}_t" /> に属する。下限を <InlineMath math="\tau" /> とする。<InlineMath math="\tau < u" /> はある <InlineMath math="n" /> で <InlineMath math="\tau_n < u" /> と同じである。<InlineMath math="\{ \tau_n < u \}" /> は <InlineMath math="\{ \tau_n \leq u - 1/k \}" /> の和だから <InlineMath math="\mathcal{F}_u" /> に属する。<InlineMath math="\{ \tau \leq t \}" /> は、<InlineMath math="m > N" /> の番号にわたる <InlineMath math="\{ \tau < t + 1/m \}" /> の共通部分なので、どの <InlineMath math="N" /> でも <InlineMath math="\mathcal{F}_{t + 1/N}" /> に属する。右連続性より <InlineMath math="\mathcal{F}_t" /> に属する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>平均 <InlineMath math="0" /> のガウス過程 <InlineMath math="(X_t)_{t \in [0,1]}" /> が、定数 <InlineMath math="K, h > 0" /> について <InlineMath math="E|X_t - X_s|^2 \leq K |t-s|^h" /> を満たすとする。任意の <InlineMath math="\gamma < h/2" /> について、指数 <InlineMath math="\gamma" /> のヘルダー連続な修正が存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_t - X_s" /> は平均 <InlineMath math="0" /> の正規分布に従い、その分散 <InlineMath math="v" /> は <InlineMath math="K|t-s|^h" /> 以下である。標準正規変数の偶数次モーメントを <InlineMath math="c_m = E Z^{2m}" /> とすると</p>
                        <BlockMath math="E|X_t - X_s|^{2m} = c_m v^m \leq c_m K^m |t-s|^{hm}" />
                        <p className="mt-2">となる。<InlineMath math="\gamma < h/2" /> に対して、<InlineMath math="m" /> を <InlineMath math="(hm - 1)/(2m) > \gamma" /> となるように大きくとる。<InlineMath math="\alpha = 2m" />、<InlineMath math="\beta = hm - 1 > 0" /> としてコルモゴロフの連続性定理を使うと、指数 <InlineMath math="\gamma" /> の修正が得られる（Theorem 1.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
