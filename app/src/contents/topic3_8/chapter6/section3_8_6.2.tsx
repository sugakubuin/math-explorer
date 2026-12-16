import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JordanHolder() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数が素数の積に一意的に分解されるように、有限群は組成列によって単純群に「分解」されます。組成列そのものは一意的ではありませんが、現れる組成因子は組成列の選び方によりません。これがジョルダン＝ヘルダーの定理です。この節では定理を証明し、組成因子の計算方法を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張と証明</h2>

            <p className="leading-relaxed">
                2 つの正規列について、長さが等しく、因子を適当に並べ替えると対応する因子どうしが同型になるとき、2 つの正規列は同値であるということにします。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ジョルダン＝ヘルダーの定理)">
                <p>有限群 <InlineMath math="G" /> の 2 つの組成列</p>
                <BlockMath math="\begin{aligned} &G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}, \\ &G = H_0 \supset H_1 \supset \cdots \supset H_s = \{e\} \end{aligned}" />
                <p>は同値である。すなわち <InlineMath math="r = s" /> であり、<InlineMath math="\{0, \ldots, r - 1\}" /> の置換 <InlineMath math="\sigma" /> で <InlineMath math="G_i/G_{i+1} \cong H_{\sigma(i)}/H_{\sigma(i)+1}" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G|" /> についての帰納法で示す。<InlineMath math="|G| = 1" /> ならどちらも長さ 0 である。<InlineMath math="|G| > 1" /> とし、位数が <InlineMath math="|G|" /> より小さい群については主張が成り立つとする。このとき <InlineMath math="r, s \geq 1" /> であり、<InlineMath math="G/G_1" /> は単純群なので <InlineMath math="|G_1| < |G|" />、同様に <InlineMath math="|H_1| < |G|" /> である。</p>
                <p className="mt-4">(i) <InlineMath math="G_1 = H_1" /> の場合：<InlineMath math="G_1 \supset G_2 \supset \cdots" /> と <InlineMath math="H_1 \supset H_2 \supset \cdots" /> は <InlineMath math="G_1" /> の組成列なので、帰納法の仮定より同値である。これに共通の因子 <InlineMath math="G/G_1" /> を加えれば、主張を得る。</p>
                <p className="mt-4">(ii) <InlineMath math="G_1 \neq H_1" /> の場合：<InlineMath math="G_1H_1" /> は <InlineMath math="G_1" /> を含む <InlineMath math="G" /> の正規部分群である。<InlineMath math="G_1H_1 = G_1" /> なら <InlineMath math="H_1 \subset G_1 \subsetneq G" /> となり、Proposition 6.1-1 による <InlineMath math="H_1" /> の極大性から <InlineMath math="H_1 = G_1" /> となって矛盾する。よって <InlineMath math="G_1 \subsetneq G_1H_1" /> であり、<InlineMath math="G_1" /> の極大性から <InlineMath math="G_1H_1 = G" /> である。<InlineMath math="K = G_1 \cap H_1" /> とおくと、<InlineMath math="K" /> は <InlineMath math="G" /> の正規部分群であり、第二同型定理（2-8 群論I の Theorem 6.2-1）より</p>
                <BlockMath math="\begin{aligned} G_1/K &\cong G_1H_1/H_1 = G/H_1, \\ H_1/K &\cong G_1H_1/G_1 = G/G_1 \end{aligned}" />
                <p>である。とくに <InlineMath math="G_1/K" /> と <InlineMath math="H_1/K" /> は単純群である。</p>
                <p className="mt-4">Theorem 6.1-1 より <InlineMath math="K" /> の組成列 <InlineMath math="K = K_0 \supset \cdots \supset K_t = \{e\}" /> がとれる。すると <InlineMath math="G_1 \supset K \supset K_1 \supset \cdots \supset K_t" /> は <InlineMath math="G_1" /> の組成列であり、帰納法の仮定より <InlineMath math="G_1 \supset G_2 \supset \cdots \supset G_r" /> と同値である。よって <InlineMath math="r - 1 = t + 1" /> であり、<InlineMath math="G_1, \ldots, G_r" /> の因子は、並べ替えと同型を除いて <InlineMath math="G_1/K \cong G/H_1" /> と <InlineMath math="K" /> の組成因子に一致する。したがって、<InlineMath math="(G_i)" /> の因子は全体として</p>
                <BlockMath math="G/G_1, \quad G/H_1, \quad K \text{ の組成因子}" />
                <p>に一致する。同様に <InlineMath math="s - 1 = t + 1" /> であり、<InlineMath math="(H_i)" /> の因子は全体として <InlineMath math="G/H_1" />、<InlineMath math="H_1/K \cong G/G_1" />、<InlineMath math="K" /> の組成因子に一致する。両者は同じなので、<InlineMath math="r = s = t + 2" /> であり、2 つの組成列は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理により、組成因子（を並べ替えと同型を除いて数えたもの）は、組成列によらない群の不変量になります。具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-1 (<InlineMath math="\mathbb{Z}/30\mathbb{Z}" /> の 2 つの組成列)</span>}>
                <p><InlineMath math="\mathbb{Z}/30\mathbb{Z}" /> の 2 つの列</p>
                <BlockMath math="\begin{aligned} &\langle 1 \rangle \supset \langle 2 \rangle \supset \langle 6 \rangle \supset \{0\}, \\ &\langle 1 \rangle \supset \langle 5 \rangle \supset \langle 15 \rangle \supset \{0\} \end{aligned}" />
                <p>の各部分群の位数は、それぞれ 30、15、5、1 と 30、6、2、1 である。因子の位数は 2、3、5 と 5、3、2 で、どれも素数なので両方とも組成列であり、組成因子は並べ替えで一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (素因数分解の一意性)">
                <p><InlineMath math="n = p_1p_2 \cdots p_k" /> を素数の積への分解（重複を許し、順序は任意）とする。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の位数 <InlineMath math="d" /> の部分群を <InlineMath math="C_d" /> と書くと、</p>
                <BlockMath math="C_n \supset C_{n/p_1} \supset C_{n/(p_1p_2)} \supset \cdots \supset C_1" />
                <p>は因子の位数が <InlineMath math="p_1, p_2, \ldots, p_k" /> の組成列である。<InlineMath math="n = q_1 \cdots q_l" /> を別の素因数分解とすると、同様に因子の位数が <InlineMath math="q_1, \ldots, q_l" /> の組成列が得られる。Theorem 6.2-1 より <InlineMath math="k = l" /> であり、<InlineMath math="q_j" /> は <InlineMath math="p_i" /> の並べ替えである。こうして、素因数分解の一意性がジョルダン＝ヘルダーの定理から従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">組成因子の計算</h2>

            <p className="leading-relaxed">
                正規部分群があれば、組成因子の計算は正規部分群と商群に分けて行えます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (正規部分群と商群の組成因子)">
                <p>有限群 <InlineMath math="G" /> の正規部分群 <InlineMath math="N" /> について、<InlineMath math="G" /> の組成因子は、<InlineMath math="N" /> の組成因子と <InlineMath math="G/N" /> の組成因子を合わせたものに（並べ替えと同型を除いて）一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> の組成列 <InlineMath math="N = N_0 \supset \cdots \supset N_t = \{e\}" /> と、<InlineMath math="G/N" /> の組成列 <InlineMath math="G/N = Q_0 \supset \cdots \supset Q_u = \{N\}" /> をとる（Theorem 6.1-1）。対応定理（2-8 群論I の Theorem 6.4-1）より、<InlineMath math="N" /> を含む部分群 <InlineMath math="M_j" /> で <InlineMath math="Q_j = M_j/N" /> となるものがある。<InlineMath math="M_{j+1}" /> は、商写像 <InlineMath math="M_j \to M_j/N" /> による正規部分群 <InlineMath math="Q_{j+1}" /> の逆像なので、<InlineMath math="M_j" /> の正規部分群である。第三同型定理（2-8 群論I の Theorem 6.3-1）より</p>
                <BlockMath math="M_j/M_{j+1} \cong (M_j/N)/(M_{j+1}/N) = Q_j/Q_{j+1}" />
                <p>は単純群である。よって</p>
                <BlockMath math="G = M_0 \supset \cdots \supset M_u = N \supset N_1 \supset \cdots \supset N_t" />
                <p>は <InlineMath math="G" /> の組成列で、その因子は <InlineMath math="G/N" /> の組成因子と <InlineMath math="N" /> の組成因子を合わせたものである。Theorem 6.2-1 より、<InlineMath math="G" /> のどの組成列の因子もこれに一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対称群の組成因子を求めます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (対称群の組成因子)">
                <p>(1) Example 6.1-1 (2) の列 <InlineMath math="S_4 \supset A_4 \supset V \supset \langle (1\,2)(3\,4) \rangle \supset \{e\}" /> は因子がすべて素数位数なので組成列であり、<InlineMath math="S_4" /> の組成因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="n \geq 5" /> なら <InlineMath math="A_n" /> は単純群であり（2-8 群論I の Theorem 7.2-1）、<InlineMath math="S_n/A_n \cong \mathbb{Z}/2\mathbb{Z}" /> である。よって <InlineMath math="S_n \supset A_n \supset \{e\}" /> は組成列であり、組成因子は <InlineMath math="A_n" /> と <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                組成因子は群の重要な不変量ですが、群を完全に決めるわけではありません。
            </p>

            <ContentBox type="remark" title="組成因子と拡大問題">
                <p><InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="V_4" /> の組成因子はどちらも <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> 2 個であり、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> と <InlineMath math="S_3" /> の組成因子はどちらも <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> です。組成因子が同じでも群は同型とは限りません。有限群を理解するという問題は、(1) 組成因子になりうる有限単純群をすべて求めること（§3.4 の Remark で触れた有限単純群の分類）と、(2) 与えられた単純群から組み立てられる群をすべて求めること（§4.4 の拡大問題）の 2 段階に分かれます。後者は前者以上に難しく、一般的な答えは知られていません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ジョルダン＝ヘルダーの定理」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「可解群の性質」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ジョルダン＝ヘルダーの定理：有限群の 2 つの組成列は長さが等しく、組成因子は並べ替えと同型を除いて一致する。</li>
                    <li><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に適用すると、素因数分解の一意性が得られる。</li>
                    <li><InlineMath math="G" /> の組成因子は、正規部分群 <InlineMath math="N" /> の組成因子と <InlineMath math="G/N" /> の組成因子を合わせたものである。組成因子が同じでも群は同型とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
