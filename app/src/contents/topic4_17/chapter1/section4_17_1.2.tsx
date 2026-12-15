import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4172 } from '../figures/Figures';

export default function ChapmanKolmogorov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1回の移動の確率が分かれば、何回も移動した後の確率はどうなるでしょうか。10日後の天気や、100回混ぜた後のカードの並びを知りたい場面です。すべての経路を数え上げるのは大変ですが、マルコフ性があれば、行列の掛け算に置き換えられます。</p>

            <p className="leading-relaxed">この対応は、確率の問題を線形代数の問題に翻訳するものです。固有値を調べれば、長い時間が経った後の様子まで見通せます。この節では、その基本になる関係式と、時間が経っても変化しない分布を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多段階の遷移確率</h2>

            <p className="leading-relaxed">行列 <InlineMath math="P" /> の <InlineMath math="n" /> 乗の <InlineMath math="(x,y)" /> 成分を <InlineMath math="p^{(n)}(x,y)" /> と書きます。<InlineMath math="S" /> が無限集合の場合も、非負の項の和として積が定まり、各行の和は <InlineMath math="1" /> のままです。<InlineMath math="n = 0" /> のときは単位行列です。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (チャップマン・コルモゴロフの方程式)">
                <p><InlineMath math="(X_n)" /> を遷移確率行列 <InlineMath math="P" /> のマルコフ連鎖とする。<InlineMath math="\mathbb{P}(X_m = x) > 0" /> ならば <InlineMath math="\mathbb{P}(X_{m+n} = y \mid X_m = x) = p^{(n)}(x,y)" /> である。また、次が成り立つ。</p>
                <BlockMath math="p^{(m+n)}(x,y) = \sum_{z \in S} p^{(m)}(x,z) \, p^{(n)}(z,y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第2の式は <InlineMath math="P^{m+n} = P^m P^n" /> の成分表示である。非負の項の和は順序を交換できるので、無限行列でも成り立つ。</p>
                <p className="mt-2">第1の式を示す。Theorem 1.1-1 の積の公式を <InlineMath math="x_0, \ldots, x_{m-1}" /> と <InlineMath math="x_{m+1}, \ldots, x_{m+n-1}" /> について足し合わせる。<InlineMath math="x_m = x" />、<InlineMath math="x_{m+n} = y" /> の部分は、<InlineMath math="\mathbb{P}(X_m = x)" /> と</p>
                <BlockMath math="\sum p(x, x_{m+1}) \cdots p(x_{m+n-1}, y)" />
                <p className="mt-2">の積になり、後者は <InlineMath math="p^{(n)}(x,y)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">方程式の意味は、途中で通る状態がどれか一つに定まるので、場合分けして足せばよいということです。マルコフ性があるので、前半と後半の確率は掛け算できます。小さい行列で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-1 (2日後の天気)">
                <p>天気のモデルでは</p>
                <BlockMath math="P^2 = \begin{pmatrix} 0.72 & 0.28 \\ 0.56 & 0.44 \end{pmatrix}" />
                <p className="mt-2">である。晴れの2日後が晴れである確率は、<InlineMath math="0.8 \cdot 0.8 + 0.2 \cdot 0.4 = 0.72" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">第2の式は、<InlineMath math="m + n" /> 回後に <InlineMath math="y" /> にいる確率を、<InlineMath math="m" /> 回後の位置 <InlineMath math="z" /> で場合分けしたものです。2状態の連鎖では、冪を完全に書き下せます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (2状態の連鎖の冪)">
                <p><InlineMath math="0 \leq a, b \leq 1" />、<InlineMath math="a + b > 0" /> とし、<InlineMath math="p(0,1) = a" />、<InlineMath math="p(1,0) = b" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="p^{(n)}(0,0) = \frac{b + a (1 - a - b)^n}{a + b}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_n = p^{(n)}(0,0)" /> とおく。1段前の状態で場合分けすると</p>
                <BlockMath math="\begin{aligned} u_{n+1} &= u_n (1 - a) + (1 - u_n) b \\ &= b + (1 - a - b) u_n \end{aligned}" />
                <p className="mt-2">である。不動点 <InlineMath math="b/(a+b)" /> を引くと、差は公比 <InlineMath math="1 - a - b" /> の等比数列になる。<InlineMath math="u_0 = 1" /> の差は <InlineMath math="a/(a+b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不動点からのずれが毎回同じ比率で縮むことが、証明の本質です。比率 <InlineMath math="1 - a - b" /> の絶対値が1より小さければ、冪の項は消えて、出発点の影響がなくなります。天気の数値を当てはめます。</p>

            <ContentBox type="example" title="Example 1.2-2 (天気の長期予報)">
                <p>天気のモデルでは <InlineMath math="a = 0.2" />、<InlineMath math="b = 0.4" /> で、<InlineMath math="p^{(n)}(0,0) = 2/3 + (1/3) \, 0.4^n" /> である。<InlineMath math="n = 2" /> では <InlineMath math="0.72" /> となる。<InlineMath math="n" /> を大きくすると <InlineMath math="2/3" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>天気のモデルで、晴れから始めた場合と雨から始めた場合の晴れの確率。どちらも3分の2に近づく。</>}>
                <Fig4172 />
            </Figure>

            <p className="leading-relaxed">初日が晴れでも雨でも、遠い未来の晴れの確率はほぼ <InlineMath math="2/3" /> です。連鎖が出発点を忘れていく現象です。これがいつ起こるのかは、第3章の主題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布の時間発展と定常分布</h2>

            <p className="leading-relaxed">初期状態が確率的に与えられる場合は、分布を横ベクトルとして扱います。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (分布の時間発展)">
                <p><InlineMath math="X_0" /> の分布を <InlineMath math="\mu" /> とすると、<InlineMath math="X_n" /> の分布は <InlineMath math="\mu P^n" /> である。また、有界な関数 <InlineMath math="f" /> を縦ベクトルとみると、<InlineMath math="\mathbb{E}_x[f(X_n)] = (P^n f)(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全確率の公式と Theorem 1.2-1 より</p>
                <BlockMath math="\mathbb{P}(X_n = y) = \sum_x \mu(x) p^{(n)}(x,y)" />
                <p className="mt-2">である。また <InlineMath math="\displaystyle \mathbb{E}_x[f(X_n)] = \sum_y p^{(n)}(x,y) f(y)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分布を行ベクトルで表すと、時間を1進める操作は、右から行列を掛ける1回の計算になります。関数の期待値の式は、同じ行列を左から掛ける形です。具体的な初期分布で計算します。</p>

            <ContentBox type="example" title="Example 1.2-3 (確率的な初日)">
                <p>天気のモデルで <InlineMath math="\mu = (0.5, 0.5)" /> なら <InlineMath math="\mu P = (0.6, 0.4)" /> である。さらに <InlineMath math="\mu P^2 = (0.64, 0.36)" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">分布が変化しなくなる状態に注目します。<InlineMath math="\mu P = \mu" /> となる分布です。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (定常分布)">
                <p><InlineMath math="S" /> 上の確率分布 <InlineMath math="\pi" /> がすべての <InlineMath math="y" /> で</p>
                <BlockMath math="\sum_{x \in S} \pi(x) p(x,y) = \pi(y)" />
                <p className="mt-2">を満たすとき、<InlineMath math="\pi" /> を <InlineMath math="P" /> の<b>定常分布</b>（stationary distribution）、または<b>不変分布</b>（invariant distribution）という。行列の形では <InlineMath math="\pi P = \pi" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (天気の定常分布)">
                <p>天気のモデルでは <InlineMath math="0.2 \, \pi(0) = 0.4 \, \pi(1)" /> と <InlineMath math="\pi(0) + \pi(1) = 1" /> から <InlineMath math="\pi = (2/3, 1/3)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定常分布は、<InlineMath math="P" /> の固有値 <InlineMath math="1" /> の左固有ベクトルです。固有値の全体については、次のことが分かります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (確率行列の固有値)">
                <p>有限状態の確率行列 <InlineMath math="P" /> は固有値 <InlineMath math="1" /> をもち、すべての固有値 <InlineMath math="\lambda" /> は <InlineMath math="|\lambda| \leq 1" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての成分が <InlineMath math="1" /> のベクトル <InlineMath math="\mathbf{1}" /> は <InlineMath math="P \mathbf{1} = \mathbf{1}" /> を満たす。<InlineMath math="Pf = \lambda f" />、<InlineMath math="f \neq 0" /> とし、<InlineMath math="|f(x)|" /> が最大の <InlineMath math="x" /> をとると</p>
                <BlockMath math="\begin{aligned} |\lambda| \, |f(x)| &\leq \sum_y p(x,y) |f(y)| \\ &\leq |f(x)| \end{aligned}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有値の絶対値が1以下であるという事実は、確率が重みつき平均であることの反映です。平均をとる操作は、最大値を大きくすることがありません。天気の行列で固有値を求めます。</p>

            <ContentBox type="example" title="Example 1.2-5 (天気の固有値)">
                <p>天気のモデルの固有値は、跡が <InlineMath math="1.4" /> だから <InlineMath math="1" /> と <InlineMath math="0.4" /> である。Example 1.2-2 の <InlineMath math="0.4^n" /> は、第2の固有値の冪である。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値 <InlineMath math="1" /> 以外の固有値が、定常分布へ近づく速さを決めます。この見方は第5章でスペクトルギャップとして精密になります。</p>

            <ContentBox type="remark" title="列ベクトルと行ベクトル">
                <p>確率の分野では、分布を行ベクトル、関数を列ベクトルとする慣習があります。分布は右から <InlineMath math="P" /> を掛けて未来へ進み、関数は左から <InlineMath math="P" /> を掛けて過去へ引き戻されます。</p>
            </ContentBox>

            <p className="leading-relaxed">定常分布がいつ存在し、ただ一つに定まるのか、そして分布がそこへ近づくのはいつかは、第3章で調べます。その前に、次の節で具体例を集め、状況の違いを観察します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 段の遷移確率は <InlineMath math="P^n" /> の成分である（Theorem 1.2-1）。</li>
                    <li><InlineMath math="X_n" /> の分布は <InlineMath math="\mu P^n" /> で、<InlineMath math="\pi P = \pi" /> を満たす分布が定常分布である。</li>
                    <li>確率行列の固有値の絶対値は <InlineMath math="1" /> 以下である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
