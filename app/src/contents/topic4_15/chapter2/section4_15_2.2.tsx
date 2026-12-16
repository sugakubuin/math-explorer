import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_2_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">指標は類関数なので、有限次元の空間に属しています。その空間に自然な内積を入れると、既約指標は互いに直交する長さ <InlineMath math="1" /> のベクトルになります。線形代数の正規直交基底と同じように扱えるので、任意の表現の分解が、内積の計算だけで求められます。この節では、この直交関係を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一直交関係</h2>

            <p className="leading-relaxed">まず、類関数の空間に内積を定めます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (指標の内積)">
                <p><InlineMath math="G" /> 上の関数 <InlineMath math="\alpha, \beta" /> に対し</p>
                <BlockMath math="\langle \alpha, \beta \rangle = \frac{1}{|G|} \sum_{g \in G} \alpha(g) \, \overline{\beta(g)}" />
                <p className="mt-2">と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (2次表現の指標のノルム)">
                <p><InlineMath math="S_3" /> の共役類の大きさは順に <InlineMath math="1, 3, 2" /> だから</p>
                <BlockMath math="\langle \chi_W, \chi_W \rangle = \frac{4 + 3 \cdot 0 + 2 \cdot 1}{6} = 1" />
                <p className="mt-2">である。同様に <InlineMath math="\langle \chi_W, 1 \rangle = (2 + 0 - 2)/6 = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">値が <InlineMath math="1" /> と <InlineMath math="0" /> になったのは偶然ではありません。その理由を説明する鍵は、表現の中の不変な元の次元が、指標の平均で数えられることです。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (不変元の次元)">
                <p><InlineMath math="V" /> の <InlineMath math="G" /> で不変な元の空間を <InlineMath math="V^G" /> とすると、次が成り立つ。</p>
                <BlockMath math="\dim V^G = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle P = \frac{1}{|G|} \sum_{g \in G} \rho(g)" /> とおく。<InlineMath math="\rho(h) P = P" /> だから、<InlineMath math="P" /> の像は <InlineMath math="V^G" /> に含まれ、<InlineMath math="v \in V^G" /> に対しては <InlineMath math="Pv = v" /> である。よって <InlineMath math="P" /> は <InlineMath math="V^G" /> への射影であり、射影のトレースは像の次元に等しい。<InlineMath math="\mathrm{tr}\, P" /> は右辺である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の右辺は指標の値の平均であり、左辺は次元なので、この平均は必ず非負の整数になります。置換表現の場合には、よく知られた数え上げの公式になります。</p>

            <ContentBox type="example" title="Example 2.2-2 (置換表現の不変元)">
                <p>置換表現 <InlineMath math="\mathbb{C}[X]" /> で不変な元は、軌道ごとに係数が一定のものだから、<InlineMath math="\dim \mathbb{C}[X]^G" /> は軌道の個数である。補題は、軌道の個数が不動点の個数の平均であるという、バーンサイドの補題を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">絡作用素は <InlineMath math="\mathrm{Hom}(V, W)" /> の不変元でした。そこでこの補題を <InlineMath math="\mathrm{Hom}(V, W)" /> に適用すれば、シューアの補題と指標がつながります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (第一直交関係)">
                <p>(1) 表現 <InlineMath math="V, W" /> に対して、次が成り立つ。</p>
                <BlockMath math="\dim \mathrm{Hom}_G(V, W) = \langle \chi_W, \chi_V \rangle" />
                <p className="mt-2">(2) <InlineMath math="V, W" /> が既約ならば、<InlineMath math="\langle \chi_V, \chi_W \rangle" /> は、<InlineMath math="V \cong W" /> のとき <InlineMath math="1" />、そうでないとき <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 1.4-2 により <InlineMath math="\mathrm{Hom}_G(V, W) = \mathrm{Hom}(V, W)^G" /> である。Proposition 2.1-2 により、その指標は <InlineMath math="\overline{\chi_V} \chi_W" /> である。Lemma 2.2-1 を適用すれば右辺を得る。</p>
                <p className="mt-2">(2) シューアの補題（Theorem 1.2-1）により、<InlineMath math="\mathrm{Hom}_G(V, W)" /> の次元は、<InlineMath math="V \cong W" /> なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> である。値は実数だから、順序を入れ替えた内積も同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、表現の分解についての知りたいことが、ほぼすべて得られます。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (重複度と指標による判定)">
                <p><InlineMath math="V_1, \ldots, V_s" /> を既約表現の代表、<InlineMath math="\chi_i" /> をその指標とする。</p>
                <p className="mt-2">(1) <InlineMath math="V \cong V_1^{m_1} \oplus \cdots \oplus V_s^{m_s}" /> ならば <InlineMath math="m_i = \langle \chi_V, \chi_i \rangle" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="V \cong W" /> であることと <InlineMath math="\chi_V = \chi_W" /> は同値である。</p>
                <p className="mt-2">(3) <InlineMath math="V" /> が既約であることと <InlineMath math="\langle \chi_V, \chi_V \rangle = 1" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle \chi_V = \sum_j m_j \chi_j" /> と <InlineMath math="\chi_i" /> の内積をとり、直交関係を使う。</p>
                <p className="mt-2">(2) 指標が等しければ重複度がすべて等しいので同値である。逆は明らかに成り立つ。</p>
                <p className="mt-2">(3) <InlineMath math="\displaystyle \langle \chi_V, \chi_V \rangle = \sum_i m_i^2" /> だから、これが <InlineMath math="1" /> になるのは、ある <InlineMath math="m_i" /> が <InlineMath math="1" /> で他が <InlineMath math="0" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) は重要です。表現が同値かどうかという、基底の変換を探す問題が、群上の2つの関数が等しいかどうかを比べるだけの問題になりました。(3) により、既約かどうかも1つの和の計算で判定できます。具体例として、正則表現に重複度の公式を適用します。</p>

            <ContentBox type="example" title="Example 2.2-3 (正則表現の指標)">
                <p>正則表現の指標は、<InlineMath math="g = e" /> で <InlineMath math="|G|" />、それ以外で <InlineMath math="0" /> である。よって</p>
                <BlockMath math="\langle \chi_{\mathrm{reg}}, \chi_i \rangle = \chi_i(e) = d_i" />
                <p className="mt-2">となり、各 <InlineMath math="V_i" /> が <InlineMath math="d_i" /> 回現れること（Theorem 1.5-1）が指標からも得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二直交関係と類関数</h2>

            <p className="leading-relaxed">既約指標は直交するので一次独立です。では、類関数全体を張るのでしょうか。個数を数えると、ちょうど足りています。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (既約指標は類関数の基底)">
                <p>既約指標 <InlineMath math="\chi_1, \ldots, \chi_s" /> は、類関数全体の空間の正規直交基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 により正規直交系だから一次独立である。類関数の空間の次元は共役類の個数であり、Proposition 1.5-2 によりこれは <InlineMath math="s" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底であることが分かれば、どんな類関数も既約指標の一次結合で表せます。係数は内積で求まります。</p>

            <ContentBox type="example" title="Example 2.2-4 (類関数の展開)">
                <p>単位元で <InlineMath math="1" />、他で <InlineMath math="0" /> の類関数を <InlineMath math="\delta" /> とする。係数は <InlineMath math="\langle \delta, \chi_i \rangle = d_i / |G|" /> だから</p>
                <BlockMath math="\delta = \frac{1}{|G|} \sum_{i=1}^{s} d_i \chi_i" />
                <p className="mt-2">である。<InlineMath math="S_3" /> なら <InlineMath math="(1 + \mathrm{sgn} + 2 \chi_W)/6" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">直交関係は、指標を「行」とする関係でした。同じ値を共役類の側から見ると、「列」の直交関係が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (第二直交関係)">
                <p><InlineMath math="g, h \in G" /> とし、<InlineMath math="C_G(g)" /> を <InlineMath math="g" /> の中心化群とする。<InlineMath math="g" /> と <InlineMath math="h" /> が共役ならば</p>
                <BlockMath math="\sum_{i=1}^{s} \chi_i(g) \overline{\chi_i(h)} = |C_G(g)|" />
                <p className="mt-2">であり、共役でなければ左辺は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共役類の代表を <InlineMath math="g_1, \ldots, g_s" />、類の大きさを <InlineMath math="c_j" /> とする。<InlineMath math="s" /> 次正方行列 <InlineMath math="X" /> を</p>
                <BlockMath math="X_{ij} = \sqrt{c_j / |G|} \, \chi_i(g_j)" />
                <p className="mt-2">で定める。第一直交関係は <InlineMath math="X X^{*} = I" /> を意味する。正方行列だから <InlineMath math="X^{*} X = I" /> でもあり、これは</p>
                <BlockMath math="\sum_{i} \overline{\chi_i(g_j)} \chi_i(g_k) = \frac{|G|}{c_j} \delta_{jk}" />
                <p className="mt-2">である。<InlineMath math="|G| / c_j = |C_G(g_j)|" /> だから主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">列の直交関係は、指標表の未知の値を求めるときや、2つの元が共役かどうかを判定するときに役立ちます。共役でない2つの元は、ある既約指標の値が必ず異なる、ということも分かります。</p>

            <ContentBox type="example" title="Example 2.2-5 (列の直交関係の確認)">
                <p><InlineMath math="S_3" /> の3つの既約指標の互換での値は <InlineMath math="1, -1, 0" /> である。2乗和は <InlineMath math="2" /> で、互換の中心化群の位数に一致する。単位元の列 <InlineMath math="(1, 1, 2)" /> との内積は <InlineMath math="1 - 1 + 0 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">こうして、指標を表にまとめれば、行も列も直交することが分かりました。次の節では、この表を実際に作る方法を調べます。</p>

            <ContentBox type="remark" title="有限群のフーリエ解析">
                <p>円周上の関数を <InlineMath math="e^{in\theta}" /> で展開するのがフーリエ級数でした。Theorem 2.2-2 は、その有限群版にあたります。可換な群では、既約指標は群から円周への準同型であり、展開は離散フーリエ変換そのものになります。</p>
            </ContentBox>

            <p className="leading-relaxed">直交関係の証明で使ったのは、平均化とシューアの補題だけでした。この2つから、表現を数値の計算で調べる体系ができあがったことになります。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不変元の次元は、指標の群全体にわたる平均である。</li>
                    <li>既約指標は、内積 <InlineMath math="\langle \cdot, \cdot \rangle" /> に関する正規直交系である（Theorem 2.2-1）。</li>
                    <li>表現は指標で決まり、重複度は内積で求められる。</li>
                    <li>既約指標は類関数の基底であり、列についても直交関係が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
