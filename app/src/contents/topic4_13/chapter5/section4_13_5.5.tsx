import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1 } from '../figures/Figures';

export default function RiemannRoch() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、<InlineMath math="\ell(D) \leq \deg D + 1" /> という上からの評価を得ました。知りたいのは下からの評価、できれば正確な値です。射影直線では上の評価が等式になりますが、一般の曲線では不足が生じます。</p>

            <p className="leading-relaxed">この不足の最大値が、曲線の種数です。この節では、まず不等式を示し、次にアデールを使って不足分を正確に表すリーマン＝ロッホの定理を証明します。以下、<InlineMath math="C" /> は非特異射影曲線、<InlineMath math="K = k(C)" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマンの不等式と種数</h2>

            <ContentBox type="theorem" title="Theorem 5.5-1 (リーマンの不等式)">
                <p>ある整数 <InlineMath math="c" /> が存在して、すべての除数 <InlineMath math="D" /> で次が成り立つ。</p>
                <BlockMath math="\ell(D) \geq \deg D + 1 - c" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in K \setminus k" />、<InlineMath math="n = [K : k(x)]" /> とし、<InlineMath math="x" /> の極の除数を <InlineMath math="A" />（次数 <InlineMath math="n" />）とする。<InlineMath math="r(D) = \deg D - \ell(D)" /> は Proposition 5.4-2 より単調非減少である。<InlineMath math="k[x]" /> の整閉包の元 <InlineMath math="u_1, \ldots, u_n" /> で <InlineMath math="K/k(x)" /> の基底をなすものをとると、極は <InlineMath math="x" /> の極の上にだけあるので、ある <InlineMath math="c_0" /> で <InlineMath math="u_i \in L(c_0 A)" /> となる。<InlineMath math="x^j u_i" />（<InlineMath math="0 \leq j \leq m - c_0" />）は <InlineMath math="L(mA)" /> の一次独立な元なので、<InlineMath math="r(mA) \leq n (c_0 - 1)" /> である。</p>
                <p className="mt-2">任意の <InlineMath math="D" /> に対し、<InlineMath math="x" /> の極でない点の正の部分を消す多項式 <InlineMath math="h(x)" /> をとると、十分大きい <InlineMath math="m" /> で <InlineMath math="D - \mathrm{div}(h) \leq mA" /> となる。線形同値で <InlineMath math="r" /> は不変なので、<InlineMath math="r(D) \leq n (c_0 - 1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不足分が除数によらず上から抑えられるので、その最大値を考えることができます。曲線の複雑さを 1 つの整数で表すこの不変量が、種数です。複素数体の上では、曲面としての穴の数と一致することが知られています。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (種数)">
                <p><InlineMath math="\displaystyle g = \max_D \{ \deg D - \ell(D) + 1 \}" /> を <InlineMath math="C" /> の<b>種数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (直線の種数)">
                <p><InlineMath math="\mathbb{P}^1" /> では、<InlineMath math="\ell(n [\infty]) = n + 1" /> で、<InlineMath math="\deg - \ell + 1 = 0" /> である。次の命題により、大きい次数では一定値 <InlineMath math="g" /> になるので、<InlineMath math="g = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="D = 0" /> とすると値は <InlineMath math="0" /> なので、<InlineMath math="g \geq 0" /> です。定義では最大値をとりましたが、次数が大きい除数では、いつでも最大値が達成されます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (大きい次数での等式)">
                <p>ある <InlineMath math="N" /> が存在して、<InlineMath math="\deg D \geq N" /> ならば <InlineMath math="\ell(D) = \deg D + 1 - g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> を与える <InlineMath math="D_0" /> をとる。<InlineMath math="\deg D \geq \deg D_0 + g" /> なら <InlineMath math="\ell(D - D_0) \geq \deg(D - D_0) + 1 - g \geq 1" /> なので、<InlineMath math="D_0 + \mathrm{div}(f) \leq D" /> となる <InlineMath math="f" /> がある。<InlineMath math="r" /> の単調性より <InlineMath math="r(D) \geq r(D_0) = g - 1" /> で、最大性より等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">射影直線の次に簡単な曲線が、種数 <InlineMath math="1" /> の楕円曲線です。極の位数が <InlineMath math="2" /> の関数と <InlineMath math="3" /> の関数から、すべての関数が作れることに注目してください。</p>

            <ContentBox type="example" title="Example 5.5-2 (楕円曲線の種数)">
                <p>標数が <InlineMath math="2" /> でないとし、<InlineMath math="y^2 = x^3 - x" /> の射影閉包 <InlineMath math="C" /> を考える。無限遠点 <InlineMath math="O = (0 : 1 : 0)" /> は 1 点で非特異である。<InlineMath math="[K : k(x)] = 2" /> より <InlineMath math="x" /> は <InlineMath math="O" /> で位数 <InlineMath math="-2" />、<InlineMath math="y" /> は位数 <InlineMath math="-3" /> である。<InlineMath math="O" /> 以外で正則な関数は座標環 <InlineMath math="k[x, y]" /> の元なので、<InlineMath math="L(mO)" /> の基底は <InlineMath math="x^i y^{\varepsilon}" />（<InlineMath math="2i + 3\varepsilon \leq m" />）で、<InlineMath math="m \geq 1" /> では <InlineMath math="\ell(mO) = m" /> である。よって <InlineMath math="g = 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>曲線 <InlineMath math="y^2 = x^3 - x" /> の実数の点（無限遠点 <InlineMath math="O" /> は図の外）。</>}>
                <Fig5_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アデールとヴェイユ微分</h2>

            <p className="leading-relaxed">次数が小さい除数では、不等式は一般に等式になりません。その差が何を数えているかを知りたいのです。</p>

            <p className="leading-relaxed">考えたいのは、「各点で勝手に指定した極の部分をもつ関数が、大域的に存在するか」という問題です。そこで、点ごとの情報を独立に集めた大きな環を用意します。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (アデール)">
                <p>次の族の全体を <InlineMath math="\mathbb{A}" /> とする。<InlineMath math="r_P \in K" /> で、有限個を除く <InlineMath math="P" /> で <InlineMath math="r_P \in \mathcal{O}_P" /> とする。除数 <InlineMath math="D" /> に対し <InlineMath math="\mathbb{A}(D)" /> を次で定める。</p>
                <BlockMath math="\begin{aligned} \mathbb{A}(D) = \{ r \in \mathbb{A} \mid \\ \mathrm{ord}_P r_P \geq -D(P) \} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 (対角埋め込み)">
                <p><InlineMath math="f \in K" /> は、すべての <InlineMath math="r_P = f" /> とするアデールになる。<InlineMath math="K \cap \mathbb{A}(D) = L(D)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">大域的な関数 <InlineMath math="K" /> と、局所的に条件を満たす元 <InlineMath math="\mathbb{A}(D)" /> を足しても届かない部分の次元が、まさに不足分です。次の命題がこれを示します。無限次元の空間どうしの商ですが、次元は有限になります。</p>

            <ContentBox type="proposition" title="Proposition 5.5-2 (指数とアデール)">
                <p><InlineMath math="i(D) = \dim_k \mathbb{A}/(\mathbb{A}(D) + K)" /> は有限で、次が成り立つ。</p>
                <BlockMath math="\ell(D) = \deg D + 1 - g + i(D)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D \leq E" /> に対し <InlineMath math="\dim \mathbb{A}(E)/\mathbb{A}(D) = \deg E - \deg D" /> である（各点で <InlineMath math="t^{-E(P)} \mathcal{O}_P / t^{-D(P)} \mathcal{O}_P" /> の直和）。次は完全列である。</p>
                <BlockMath math="\begin{aligned} 0 &\to L(E)/L(D) \to \mathbb{A}(E)/\mathbb{A}(D) \\ &\to \frac{\mathbb{A}(E) + K}{\mathbb{A}(D) + K} \to 0 \end{aligned}" />
                <p className="mt-2">よって右端の次元は <InlineMath math="r(E) - r(D)" /> である。任意の有限個のアデールは、十分大きい <InlineMath math="E" /> の <InlineMath math="\mathbb{A}(E)" /> に入り、Proposition 5.5-1 より <InlineMath math="r(E) = g - 1" /> である。よって <InlineMath math="i(D) = g - 1 - r(D)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">余ったものの次元を調べるには、双対、つまりその上の線形形式を考えるのが線形代数の定石です。<InlineMath math="K" /> と <InlineMath math="\mathbb{A}(D)" /> の上で消える線形形式が、複素解析の留数をとる操作の代わりになります。</p>

            <ContentBox type="definition" title="Definition 5.5-3 (ヴェイユ微分)">
                <p><InlineMath math="k" /> 線形写像 <InlineMath math="\omega : \mathbb{A} \to k" /> で、ある <InlineMath math="D" /> に対して <InlineMath math="\mathbb{A}(D) + K" /> 上 <InlineMath math="0" /> となるものを<b>ヴェイユ微分</b>という。その全体を <InlineMath math="\Omega" />、<InlineMath math="\mathbb{A}(D) + K" /> 上 <InlineMath math="0" /> のもの全体を <InlineMath math="\Omega(D)" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-4 (直線の微分)">
                <p><InlineMath math="\mathbb{P}^1" /> では <InlineMath math="i(-2[\infty]) = 0 - (-2) - 1 + 0 = 1" /> なので、<InlineMath math="\Omega(-2 [\infty])" /> は <InlineMath math="1" /> 次元である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Omega(D)" /> の次元は <InlineMath math="i(D)" /> です。さらに <InlineMath math="K" /> の元 <InlineMath math="f" /> に対し <InlineMath math="(f \omega)(r) = \omega(f r)" /> と定めると、<InlineMath math="\Omega" /> は <InlineMath math="K" /> ベクトル空間になります。</p>

            <p className="leading-relaxed">個々の <InlineMath math="\Omega(D)" /> は大きくなりえますが、<InlineMath math="K" /> の上ではどれほどの大きさでしょうか。答えは驚くほど簡単です。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (微分の空間の次元)">
                <p><InlineMath math="\dim_K \Omega = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\deg D \leq -2" /> なら <InlineMath math="i(D) \geq 1" /> なので <InlineMath math="\Omega \neq 0" /> である。<InlineMath math="\omega_1" />、<InlineMath math="\omega_2" /> が <InlineMath math="K" /> 上独立とし、両方を含む <InlineMath math="\Omega(D)" /> をとる。次数 <InlineMath math="n" /> の有効除数 <InlineMath math="B" /> に対し、<InlineMath math="f \mapsto f \omega_j" /> は <InlineMath math="L(B) \to \Omega(D - B)" /> の単射で、像は交わらない。よって <InlineMath math="i(D - B) \geq 2 \ell(B) \geq 2 (n + 1 - g)" /> である。<InlineMath math="n > \deg D" /> なら <InlineMath math="\ell(D - B) = 0" /> なので <InlineMath math="i(D - B) = n - \deg D - 1 + g" /> である。<InlineMath math="n" /> を大きくすると矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Omega" /> が <InlineMath math="K" /> 上 <InlineMath math="1" /> 次元なので、<InlineMath math="0" /> でない微分はどれも、他の微分の関数倍です。そこで 1 つの微分を選び、それがどこまで大きい <InlineMath math="\mathbb{A}(D)" /> を消すかを記録します。</p>

            <ContentBox type="definition" title="Definition 5.5-4 (標準除数)">
                <p><InlineMath math="\omega \neq 0" /> に対し、<InlineMath math="\omega \in \Omega(D)" /> となる最大の除数 <InlineMath math="D" /> を <InlineMath math="(\omega)" /> と書き、<b>標準除数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-5 (直線の標準除数)">
                <p><InlineMath math="\mathbb{P}^1" /> の標準除数は <InlineMath math="-2 [\infty]" /> と線形同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">最大の <InlineMath math="D" /> が存在するのは、<InlineMath math="\mathbb{A}(\max(D_1, D_2)) = \mathbb{A}(D_1) + \mathbb{A}(D_2)" /> で、<InlineMath math="i(D) > 0" /> となる次数は有界だからです。また <InlineMath math="(f \omega) = (\omega) + \mathrm{div}(f)" /> なので、Lemma 5.5-1 より標準除数はすべて線形同値です。</p>

            <p className="leading-relaxed">この類を <InlineMath math="W" /> と書きます。関数の選び方によらず曲線だけで定まる、特別な除数の類です。これで定理を述べる準備がそろいました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン＝ロッホの定理</h2>

            <ContentBox type="theorem" title="Theorem 5.5-2 (リーマン＝ロッホの定理)">
                <p>標準除数 <InlineMath math="W" /> と任意の除数 <InlineMath math="D" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \ell(D) - \ell(W - D) \\ = \deg D + 1 - g \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W = (\omega)" /> とする。<InlineMath math="f \in L(W - D)" /> に対し <InlineMath math="(f \omega) = W + \mathrm{div}(f) \geq D" /> なので、<InlineMath math="f \omega \in \Omega(D)" /> である。この写像は単射である。任意の <InlineMath math="\eta \in \Omega(D)" /> は Lemma 5.5-1 より <InlineMath math="f \omega" /> と書け、<InlineMath math="(\eta) \geq D" /> なので <InlineMath math="f \in L(W - D)" /> である。よって <InlineMath math="i(D) = \ell(W - D)" /> で、Proposition 5.5-2 から定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の左辺の <InlineMath math="\ell(W - D)" /> が、リーマンの不等式の不足分を表しています。特別な <InlineMath math="D" /> を代入すると、種数と標準除数の関係などの重要な等式が得られます。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (標準除数の性質)">
                <p><InlineMath math="\ell(W) = g" />、<InlineMath math="\deg W = 2g - 2" /> である。<InlineMath math="\deg D > 2g - 2" /> なら <InlineMath math="\ell(D) = \deg D + 1 - g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = 0" /> で <InlineMath math="1 - \ell(W) = 1 - g" />、<InlineMath math="D = W" /> で <InlineMath math="\ell(W) - 1 = \deg W + 1 - g" /> である。<InlineMath math="\deg D > 2g - 2" /> なら <InlineMath math="\deg (W - D) < 0" /> なので <InlineMath math="\ell(W - D) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数が <InlineMath math="2g - 2" /> より大きければ補正の項は消えるので、次元は次数と種数だけで決まります。この計算力を使うと、種数の小さい曲線を分類できます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-3 (種数 0 の曲線)">
                <p>種数 <InlineMath math="0" /> の非特異射影曲線は <InlineMath math="\mathbb{P}^1" /> に同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="P" /> に対して、<InlineMath math="\ell(P) = 2" /> である（Corollary 5.5-1）。よって <InlineMath math="P" /> にだけ 1 位の極をもつ <InlineMath math="f \notin k" /> があり、次数公式で <InlineMath math="[K : k(f)] = 1" /> なので <InlineMath math="K = k(f)" /> である。Corollary 5.3-1 より <InlineMath math="C \cong \mathbb{P}^1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">種数 <InlineMath math="0" /> の曲線は射影直線しかないことがわかりました。種数 <InlineMath math="1" /> との違いを、標準除数で比べてみます。</p>

            <ContentBox type="example" title="Example 5.5-6 (種数の一覧)">
                <p><InlineMath math="\mathbb{P}^1" /> では <InlineMath math="W = -2 [\infty]" />、<InlineMath math="\ell(W) = 0" /> である。楕円曲線では <InlineMath math="g = 1" /> で <InlineMath math="\deg W = 0" />、<InlineMath math="\ell(W) = 1" /> なので、<InlineMath math="W \sim 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">リーマン＝ロッホの定理は、関数の存在を保証する定理として、曲線の理論の中心にあります。ここで使った微分と、微分積分の微分形式との関係に触れておきます。</p>

            <ContentBox type="remark" title="微分形式との関係">
                <p>ヴェイユ微分は、有理微分形式 <InlineMath math="f dx" /> の留数の和を一般化したものとして知られています。なお、コンパクトリーマン面の場合のリーマン＝ロッホの定理は、4-2 複素解析II の第9章で扱っています。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、曲線の点と関数の関係を、位数、交点数、除数を通して調べました。次の章では再び一般の次元に戻り、多様体の大域的な性質を扱います。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>種数は <InlineMath math="\deg D - \ell(D) + 1" /> の最大値である。</li>
                    <li><InlineMath math="\ell(D) - \ell(W - D) = \deg D + 1 - g" /> が成り立つ。</li>
                    <li><InlineMath math="\deg W = 2g - 2" /> で、種数 <InlineMath math="0" /> の曲線は射影直線である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
