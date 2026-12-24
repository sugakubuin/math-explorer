import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigHJMDrift } from '../figures/Figures';

export default function MathematicalFinanceConnection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率的偏微分方程式が、数理ファイナンスで自然に現れる例が、金利の期間構造のモデルです。ある日の金利は、満期ごとに異なる値をもち、満期の関数（曲線）として表されます。この曲線全体が、時間とともに確率的に動くので、金利のモデルは、関数空間に値をとる確率過程、つまり確率的偏微分方程式になります。</p>

            <p className="leading-relaxed">ハース＝ジャロー＝モートン（HJM）のモデルでは、裁定機会がないという条件が、ドリフトを、ボラティリティで決めます。この節では、その条件を、確率的フビニの定理を使って導き、満期方向の平行移動が作る、半群の枠組みで、方程式を書き直します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">HJM モデルとドリフト条件</h2>

            <p className="leading-relaxed">金利の期間構造のモデルでは、満期ごとの先渡し金利が、確率過程として時間発展します。満期 <InlineMath math="T" /> も変数と見ると、先渡し金利の曲線全体が、確率的偏微分方程式に従うことになります。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (先渡し金利と割引債)">
                <p>時刻 <InlineMath math="t" /> に観察される、満期 <InlineMath math="T" /> の<b>瞬間先渡し金利</b> <InlineMath math="f(t, T)" />（<InlineMath math="t \le T" />）と、<b>短期金利</b> <InlineMath math="r_t = f(t, t)" />、満期 <InlineMath math="T" /> の<b>割引債</b>の価格 <InlineMath math="P(t, T)" />、<b>マネー・マーケット勘定</b> <InlineMath math="B_t" /> を、次で定める。</p>
                <BlockMath math="\begin{aligned} &P(t, T) = \exp\left(-\int_t^Tf(t, u)\,du\right), \\ &B_t = \exp\left(\int_0^tr_s\,ds\right) \end{aligned}" />
                <p><b>HJM モデル</b>（Heath–Jarrow–Morton model）は、各満期 <InlineMath math="T" /> について、先渡し金利が <InlineMath math="df(t, T) = \alpha(t, T)\,dt + \sigma(t, T)\,dW_t" />（<InlineMath math="W" /> は 1 次元ブラウン運動）に従うモデルである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (ホー＝リーモデル)">
                <p>ボラティリティが定数 <InlineMath math="\sigma(t, T) = \sigma" /> のとき、<b>ホー＝リーモデル</b>（Ho–Lee model）という。たとえば <InlineMath math="\sigma = 0.01" />（年率 <InlineMath math="1\%" />）とする。先渡し金利は、すべての満期で、同じブラウン運動 <InlineMath math="W" /> に、同じ強さ <InlineMath math="\sigma" /> で動く（曲線全体の平行移動）。</p>
            </ContentBox>

            <p className="leading-relaxed">無裁定の条件が、ドリフト <InlineMath math="\alpha" /> を、<InlineMath math="\sigma" /> から決めます。</p>

            <p className="leading-relaxed">無裁定の条件は、割引債の価格を銀行口座で割ったものが、マルチンゲールであることです。この条件が、ドリフトとボラティリティの関係を決めます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (HJM のドリフト条件)">
                <p>割引債の価格を、<InlineMath math="B" /> で割った <InlineMath math="P(t, T)/B_t" /> が、すべての満期 <InlineMath math="T" /> で、（リスク中立測度のもとでの）マルチンゲールであることと、次の関係は同値である。</p>
                <BlockMath math="\alpha(t, T) = \sigma(t, T)\int_t^T\sigma(t, u)\,du" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle A(t, T) = \displaystyle\int_t^T\alpha(t, u)\,du" />、<InlineMath math="\displaystyle S(t, T) = \displaystyle\int_t^T\sigma(t, u)\,du" /> とおく。確率的フビニの定理（Lemma 3.4-1）により、<InlineMath math="\displaystyle\int_t^T\left(\int_0^t\sigma(s, u)\,dW_s\right)du = \int_0^t\left(\int_t^T\sigma(s, u)\,du\right)dW_s" /> と順序を交換できるので、<InlineMath math="\displaystyle \log P(t, T) = -\displaystyle\int_t^Tf(t, u)\,du" /> の微分は、次になる。</p>
                <BlockMath math="d\log P(t, T) = \bigl(r_t - A(t, T)\bigr)\,dt - S(t, T)\,dW_t" />
                <p>ここで、<InlineMath math="r_t\,dt" /> は、積分の下端 <InlineMath math="t" /> の動き（<InlineMath math="f(t, t) = r_t" />）から出る項である。伊藤の公式で、<InlineMath math="dP/P = \bigl(r_t - A + \tfrac{1}{2}S^2\bigr)dt - S\,dW" /> である。<InlineMath math="B" /> で割ると、<InlineMath math="d(P/B) = (P/B)\bigl[(-A + \tfrac{1}{2}S^2)\,dt - S\,dW\bigr]" /> となる。これが局所マルチンゲールであるための必要十分条件は、ドリフトが <InlineMath math="0" />、つまり <InlineMath math="A(t, T) = \dfrac{1}{2}S(t, T)^2" /> である。両辺を <InlineMath math="T" /> で微分すると、<InlineMath math="\displaystyle \alpha(t, T) = S(t, T)\partial_TS(t, T) = \sigma(t, T)\displaystyle\int_t^T\sigma(t, u)\,du" /> となる。逆に、この関係から <InlineMath math="A = S^2/2" /> が従う（<InlineMath math="T = t" /> で両辺が <InlineMath math="0" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.4-1 は一般的な主張なので、具体例で感触をつかみます。「ホー＝リーモデルのドリフト」を見ます。</p>

            <ContentBox type="example" title="Example 7.4-2 (ホー＝リーモデルのドリフト)">
                <p><InlineMath math="\sigma(t, T) = \sigma" />（定数）のとき、<InlineMath math="\alpha(t, T) = \sigma^2(T - t)" /> である。<InlineMath math="\sigma = 0.01" /> では、<InlineMath math="T - t = 10" /> 年で <InlineMath math="\alpha = 10^{-4} \times 10 = 0.001" /> である。確認すると、<InlineMath math="S(t, T) = \sigma(T - t)" />、<InlineMath math="T - t = 5" /> のとき <InlineMath math="S = 0.05" />、<InlineMath math="\displaystyle A = \displaystyle\int_0^5\sigma^2x\,dx = \dfrac{\sigma^2 \cdot 25}{2} = 0.00125 = \dfrac{1}{2}S^2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (バシチェック型のボラティリティ)">
                <p><InlineMath math="\sigma(t, T) = \sigma e^{-a(T - t)}" />（満期が遠いほどボラティリティが小さい）のとき、<InlineMath math="S(t, T) = \dfrac{\sigma(1 - e^{-ax})}{a}" />（<InlineMath math="x = T - t" />）で、<InlineMath math="\alpha = \sigma^2e^{-ax}\dfrac{1 - e^{-ax}}{a}" /> である。<InlineMath math="\sigma = 0.01" />、<InlineMath math="a = 0.1" /> のとき、<InlineMath math="x = 1,\ 5,\ 10" /> で、<InlineMath math="\alpha \approx 8.61 \times 10^{-5},\ 2.387 \times 10^{-4},\ 2.325 \times 10^{-4}" /> である。ドリフトは、<InlineMath math="x = 5" /> 付近で最大になる。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>Example 7.4-3 のドリフト <InlineMath math="\alpha(x) = \sigma^2e^{-ax}(1 - e^{-ax})/a" />（<InlineMath math="\sigma = 0.01" />、<InlineMath math="a = 0.1" />）を、満期までの時間 <InlineMath math="x" /> の関数として描いた図。<InlineMath math="x = 1,\ 5,\ 10" /> での値 <InlineMath math="8.61 \times 10^{-5},\ 2.387 \times 10^{-4},\ 2.325 \times 10^{-4}" /> を点で示した。</>}>
                <FigHJMDrift />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率的偏微分方程式としての定式化</h2>

            <p className="leading-relaxed">先渡し金利を、満期までの時間 <InlineMath math="x = T - t" /> の関数として見ると、曲線全体の時間発展になります。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (ムジエラの表示)">
                <p><InlineMath math="r_t(x) = f(t, t + x)" />（<InlineMath math="x \ge 0" />）とおく。これを、<b>ムジエラの表示</b>（Musiela parametrization）という。HJM の方程式は、<InlineMath math="x" /> についての関数 <InlineMath math="r_t" /> の、次の確率的発展方程式になる。</p>
                <BlockMath math="dr_t = \bigl(\partial_xr_t + \alpha(t, \cdot)\bigr)\,dt + \sigma(t, \cdot)\,dW_t" />
                <p>ここで、<InlineMath math="\partial_x" /> は、満期方向の微分である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.4-4 (<InlineMath math="\partial_x" /> の生成する半群)</span>}>
                <p><InlineMath math="A = \partial_x" /> が生成する半群は、平行移動 <InlineMath math="S(t)g(x) = g(x + t)" /> である。実際、<InlineMath math="\dfrac{d}{dt}S(t)g = g'(x + t) = \partial_xS(t)g" /> である。この半群は、熱方程式の半群と異なり、平滑化の効果をもたない（<InlineMath math="g" /> が連続でなければ、<InlineMath math="S(t)g" /> も連続でない）。また、自己共役でもなく、<InlineMath math="\|S(t)g\|_{L^2(0, \infty)}" /> は、<InlineMath math="t" /> とともに、減少する（左側が切り落とされる）。適切な重みつきのソボレフ空間では、強連続半群になり、第 3 章のマイルド解の枠組みが使える。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた事実は、一般にも成り立ちます。Proposition 7.4-1（マイルド解の表示）として述べます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (マイルド解の表示)">
                <p>ドリフトとボラティリティが、時間に依存しない関数 <InlineMath math="\alpha(x)" />、<InlineMath math="\sigma(x)" /> のとき、方程式のマイルド解は、次で与えられる。</p>
                <BlockMath math="r_t = S(t)r_0 + \int_0^tS(t - s)\alpha\,ds + \int_0^tS(t - s)\sigma\,dW_s" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 3.2-1 のマイルド解の定義に、<InlineMath math="A = \partial_x" />、<InlineMath math="F = \alpha" />（定数）、<InlineMath math="B = \sigma" />（定数）を代入すると、そのまま式になる。確率積分は、<InlineMath math="H" /> の元として、イトー等長性（Theorem 2.2-1）の条件 <InlineMath math="\displaystyle\int_0^T\|S(r)\sigma\|^2\,dr < \infty" /> が成り立つとき定義できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.4-1 の主張が実際にどう働くかを、「ホー＝リーモデルのマイルド解」で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-5 (ホー＝リーモデルのマイルド解)">
                <p>ホー＝リーモデルで、<InlineMath math="\sigma(x) = \sigma" />、<InlineMath math="\alpha(x) = \sigma^2x" /> とする。マイルド解の公式に代入すると、<InlineMath math="S(t)r_0(x) = r_0(x + t)" />、<InlineMath math="\displaystyle\int_0^tS(t - s)\alpha\,ds = \int_0^t\sigma^2(x + t - s)\,ds = \sigma^2\left(xt + \frac{t^2}{2}\right)" />、<InlineMath math="\displaystyle\int_0^tS(t - s)\sigma\,dW_s = \sigma W_t" /> なので、次が成り立つ。</p>
                <BlockMath math="r_t(x) = r_0(x + t) + \sigma^2\left(xt + \frac{t^2}{2}\right) + \sigma W_t" />
                <p>初期の金利曲線が、水平な <InlineMath math="r_0 \equiv 0.03" /> のとき、<InlineMath math="t = 1" />、<InlineMath math="x = 2" /> で、<InlineMath math="r_1(2) = 0.03 + 10^{-4} \times 2.5 + 0.01W_1 = 0.03025 + 0.01W_1" /> である。曲線全体が、<InlineMath math="\sigma W_t" /> だけ平行に移動する。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた点について、「確率的ボラティリティと無限次元のノイズ」の観点から補足します。</p>

            <ContentBox type="remark" title="確率的ボラティリティと無限次元のノイズ">
                <p>ここでは、1 次元のブラウン運動で、すべての満期が同じノイズを受ける、簡単な場合を扱いました。現実の金利は、満期ごとに独立な成分をもつので、無限次元のウィーナー過程（第 1 章）を使い、<InlineMath math="\sigma(t, x)" /> を、<InlineMath math="U" /> から <InlineMath math="\mathbb{R}" /> への作用素の族にします。ドリフト条件は、<InlineMath math="\displaystyle \alpha(x) = \langle\sigma(x), \int_0^x\sigma(u)\,du\rangle_{U}" /> の形に一般化されます。</p>
                <p>ボラティリティ自体も確率的に動くモデル（確率ボラティリティモデル）では、先渡し分散の曲線を、同じ形の確率的偏微分方程式で表します。この方向は、確率的偏微分方程式の、金融工学への応用の入口です。</p>
            </ContentBox>

            <p className="leading-relaxed">「確率的ボラティリティと無限次元のノイズ」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>HJM モデル: <InlineMath math="df(t, T) = \alpha\,dt + \sigma\,dW" />。割引債 <InlineMath math="P/B" /> がマルチンゲールであることと、ドリフト条件 <InlineMath math="\displaystyle \alpha(t, T) = \sigma(t, T)\int_t^T\sigma(t, u)\,du" /> は同値である。証明には、確率的フビニの定理を使う。</li>
                    <li>ホー＝リーモデル（<InlineMath math="\sigma" /> 一定）では <InlineMath math="\alpha = \sigma^2(T - t)" />、<InlineMath math="\sigma = 0.01" />、<InlineMath math="T - t = 10" /> で <InlineMath math="0.001" /> である。</li>
                    <li>ムジエラの表示 <InlineMath math="r_t(x) = f(t, t + x)" /> では、方程式は <InlineMath math="dr_t = (\partial_xr_t + \alpha)\,dt + \sigma\,dW_t" /> で、<InlineMath math="\partial_x" /> は平行移動の半群を生成する。ホー＝リーモデルのマイルド解は <InlineMath math="r_t(x) = r_0(x + t) + \sigma^2(xt + t^2/2) + \sigma W_t" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
