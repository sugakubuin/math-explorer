import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RepresentationOfEllipticFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> と <InlineMath math="\wp'" /> は、ただの例ではありません。同じ格子に関するすべての楕円関数が、この2つから四則演算で作れます。本節では、この表示定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">多項式が <InlineMath math="z" /> から四則演算で作れるように、楕円関数はすべて <InlineMath math="\wp" /> と <InlineMath math="\wp'" /> から作れます。証明は、零点と極を数え上げ、同じ零点と極をもつ有理式を組み立てるという方針です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">偶の楕円関数</h2>

            <ContentBox type="lemma" title="Lemma 3.6-1 (半周期での位数)">
                <p>偶の楕円関数 <InlineMath math="f \ne 0" /> の、半周期と格子点での位数は偶数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2c \in \Lambda" /> とする。<InlineMath math="f(c + z) = f(-c - z) = f(c - z)" /> なので、<InlineMath math="g(z) = f(c + z)" /> は偶関数である。偶関数のローラン展開は偶数次の項だけからなるので、最初の項の次数は偶数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、偶の楕円関数の零点と極は、「半分」ずつに分けて数えられます。</p>

            <p className="leading-relaxed">位数が偶数であることは、有理式で表すための必要条件になっています。<InlineMath math="\wp - \wp(c)" /> は、半周期で2位の零点をもつからです。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (偶楕円関数の表示)">
                <p>偶の楕円関数は、<InlineMath math="\wp" /> の有理式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \ne 0" /> とする。零点と極は <InlineMath math="\pm a" /> の組で現れ、位数は等しい。格子点でない零点と極から、組ごとに代表 <InlineMath math="a_k" /> を1つ選ぶ。<InlineMath math="m_k" /> を、<InlineMath math="a_k" /> が半周期でなければ位数 <InlineMath math="\mathrm{ord}_{a_k}f" />、半周期ならその半分とする。Lemma 3.6-1 より <InlineMath math="m_k" /> は整数である。</p>
                <BlockMath math="R(z) = \prod_k\bigl(\wp(z) - \wp(a_k)\bigr)^{m_k}" />
                <p>は、格子点の外で <InlineMath math="f" /> と同じ零点と極をもつ。よって <InlineMath math="f/R" /> は格子点の外に零点も極ももたない。Theorem 2.4-3 より、格子点にも零点や極はもてないので、<InlineMath math="f/R" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な作り方がそのまま証明になっています。</p>

            <p className="leading-relaxed">具体的な関数で、実際に有理式を組み立ててみます。零点と極を調べることが出発点になります。</p>

            <ContentBox type="example" title="Example 3.6-1 (2倍角の関数)">
                <p><InlineMath math="f(z) = \wp(2z)" /> は偶の楕円関数である。極は4つの点 <InlineMath math="0, \omega_j/2" /> でそれぞれ2位なので、分母は <InlineMath math="\displaystyle \prod(\wp - e_j) = (\wp')^2/4" /> である。具体的な式は5.3節で求める。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">偶関数の場合が片付けば、一般の場合は簡単です。奇関数は、<InlineMath math="\wp'" /> で割ると偶関数になるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の楕円関数</h2>

            <ContentBox type="theorem" title="Theorem 3.6-2 (楕円関数の表示定理)">
                <p>任意の楕円関数 <InlineMath math="f \in \mathcal{K}(\Lambda)" /> は、有理関数 <InlineMath math="R_1, R_2" /> を用いて次の形にただ1通りに書ける。</p>
                <BlockMath math="f = R_1(\wp) + R_2(\wp)\,\wp'" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.3-2 より <InlineMath math="f = f_+ + f_-" /> と分解する。<InlineMath math="f_+" /> と <InlineMath math="f_-/\wp'" /> はともに偶の楕円関数なので、Theorem 3.6-1 より <InlineMath math="\wp" /> の有理式である。一意性は偶奇分解の一意性と、<InlineMath math="\wp" /> が超越的であること（定数でない関数は多項式の根にならない）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">体の言葉でまとめると、楕円関数体の構造が代数的に記述できます。</p>

            <p className="leading-relaxed">この記述は、有理関数の体に平方根を1つ付け加えた拡大という形をしています。代数学の言葉がそのまま適用できることがわかります。</p>

            <ContentBox type="corollary" title="Corollary 3.6-1 (楕円関数体の構造)">
                <p>楕円関数体について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathcal{K}(\Lambda) &= \mathbb{C}(\wp, \wp') \\ &\cong \mathrm{Frac}\,\mathbb{C}[x, y]/(F) \end{aligned}" />
                <p>ここで <InlineMath math="F = y^2 - 4x^3 + g_2x + g_3" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \mapsto \wp" />、<InlineMath math="y \mapsto \wp'" /> は、Theorem 3.4-1 により準同型を定める。右辺の体の元は <InlineMath math="R_1(x) + R_2(x)y" /> と書け、Theorem 3.6-2 の一意性から単射、表示定理から全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">代数的な関係式の存在は、加法公式などの具体的な恒等式を見いだす手がかりになります。どんな楕円関数も同じ土俵で扱えるのです。</p>

            <p className="leading-relaxed">とくに、任意の2つの楕円関数の間には、代数的な関係式があります。</p>

            <ContentBox type="example" title={<span>Example 3.6-2 (<InlineMath math="\wp''" /> の表示)</span>}>
                <p><InlineMath math="\wp''" /> は偶なので <InlineMath math="\wp" /> の有理式である。極は格子点の4位だけだから <InlineMath math="\wp" /> の2次式で、Corollary 3.4-2 より <InlineMath math="6\wp^2 - g_2/2" /> である。<InlineMath math="\wp'''" /> は奇で、<InlineMath math="12\wp\wp'" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="代数曲線の関数体">
                <p>Corollary 3.6-1 は、解析的に定義した楕円関数の全体が、代数的に定義される3次曲線の有理関数の全体と一致することを述べています。コンパクトリーマン面が代数曲線であるという一般的な事実の、最も具体的な現れです。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円関数の体は、2つの生成元と1本の代数関係式で記述できました。超越的に見えた関数の世界が、代数の言葉で完全に書き表せたことになります。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>偶の楕円関数は、半周期で偶数の位数をもつ（Lemma 3.6-1）。</li>
                    <li>偶の楕円関数は <InlineMath math="\wp" /> の有理式である（Theorem 3.6-1）。</li>
                    <li>すべての楕円関数は <InlineMath math="R_1(\wp) + R_2(\wp)\wp'" /> と書ける（Theorem 3.6-2、Corollary 3.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
