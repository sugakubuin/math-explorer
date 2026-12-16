import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegrationBySubstitution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で積分の極限操作についての理論的な枠組みを見直しましたが、本節および次節では「定積分の計算テクニック」である置換積分と部分積分の公式が、いかにして実解析（微分積分学の基本定理）から厳密に導かれるかを確認します。
                見慣れた「<InlineMath math="dt" /> と <InlineMath math="dx" /> の変数変換」が、単なる形式的な記号操作ではなく、合成関数の連鎖律（チェーンルール）の逆操作であることが証明によって明らかになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">置換積分の法則</h2>

            <p>
                積分変数を <InlineMath math="x" /> から <InlineMath math="t" /> へ変換する置換積分の公式は、積分区間の端点 <InlineMath math="[a, b]" /> がどのように推移するかに着目して定式化されます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.2-1 (置換積分の定理)">
                <p>
                    関数 <InlineMath math="x = \phi(t)" /> が閉区間 <InlineMath math="[\alpha, \beta]" /> 上で <InlineMath math="C^1" /> 級（微分可能であり、その導関数 <InlineMath math="\phi'(t)" /> が連続）であるとする。
                </p>
                <p className="mt-4">
                    また、<InlineMath math="\phi" /> による変換領域（値域）を含む適当な区間において、関数 <InlineMath math="f(x)" /> が<strong>連続</strong>であるとする。
                    このとき、積分区間の端点が <InlineMath math="a = \phi(\alpha), b = \phi(\beta)" /> であるような定積分について、次の等式が成立する。
                </p>
                <BlockMath math="\int_a^b f(x) dx = \int_\alpha^\beta f(\phi(t)) \phi'(t) dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f(x)" /> は連続関数であるため、微積分の第1基本定理（Theorem 9.4-1）により、ある原始関数 <InlineMath math="F(x)" /> を持つ。すなわち <InlineMath math="F'(x) = f(x)" /> である。<br />
                    そして微積分の第2基本定理（Theorem 9.4-2）より、左辺の定積分は次のように計算される。
                </p>
                <BlockMath math="\int_a^b f(x) dx = F(b) - F(a)" />
                <p className="mt-4">
                    一方、合成関数 <InlineMath math="F(\phi(t))" /> の導関数を、微分法の連鎖律（チェーンルール）を用いて計算する。<InlineMath math="F, \phi" /> はともに微分可能であるから、
                </p>
                <BlockMath math="\begin{aligned} \frac{d}{dt} F(\phi(t)) &= F'(\phi(t)) \cdot \phi'(t) \\ &= f(\phi(t)) \cdot \phi'(t) \end{aligned}" />
                <p>
                    となる。<br />
                    この等式は、関数 <InlineMath math="f(\phi(t)) \phi'(t)" /> の<strong>原始関数の一つが <InlineMath math="F(\phi(t))" /> である</strong>ことを示している。
                </p>
                <p className="mt-4">
                    さらに、<InlineMath math="f" /> と <InlineMath math="\phi'" /> はともに連続であるため、右辺の被積分関数 <InlineMath math="f(\phi(t))\phi'(t)" /> は <InlineMath math="[\alpha, \beta]" /> 上で連続であり、リーマン可積分である。<br />
                    したがって、右辺の積分に対しても微積分の第2基本定理を適用することができ、
                </p>
                <BlockMath math="\begin{aligned} \int_\alpha^\beta f(\phi(t)) \phi'(t) dt &= \left[ F(\phi(t)) \right]_\alpha^\beta \\ &= F(\phi(\beta)) - F(\phi(\alpha)) \end{aligned}" />
                <p>
                    となる。
                </p>
                <p className="mt-4">
                    ここで、仮定より <InlineMath math="\phi(\alpha) = a, \phi(\beta) = b" /> であるから、これを代入すると、
                </p>
                <BlockMath math="F(\phi(\beta)) - F(\phi(\alpha)) = F(b) - F(a)" />
                <p>
                    となり、左辺の計算結果と完全に一致する。よって置換積分の公式が証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 11.2-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 11.2-1 (置換積分の例)">
                <p><InlineMath math="\displaystyle \int_0^1\sqrt{1 - x^2}\,dx" /> に <InlineMath math="x = \sin\theta" />（<InlineMath math="\theta \in [0, \pi/2]" />、<InlineMath math="C^1" /> 級）を適用すると、</p>
                <BlockMath math="\begin{aligned} \int_0^{\pi/2}\sqrt{1 - \sin^2\theta}\cos\theta\,d\theta &= \int_0^{\pi/2}\cos^2\theta\,d\theta \\ &= \int_0^{\pi/2}\frac{1 + \cos 2\theta}{2}\,d\theta = \frac{\pi}{4} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-2 (適用条件の確認)">
                <p>定理は <InlineMath math="\phi" /> が単調であることを要求しない。たとえば <InlineMath math="x = t^2" /> を <InlineMath math="[-1, 1]" /> で用いると、</p>
                <BlockMath math="\int_{-1}^12t\cos(t^2)\,dt = \int_{1}^{1}\cos x\,dx = 0" />
                <p className="mt-2">が成り立つ。一方、<InlineMath math="\displaystyle \int_{-1}^1dt = 2" /> に対して、形式的に <InlineMath math="dt = dx/(2\sqrt{x})" /> として端点を <InlineMath math="\phi(-1) = \phi(1) = 1" /> に置き換えると <InlineMath math="0" /> となり誤りである。<InlineMath math="t \in [-1, 0]" /> では <InlineMath math="t = -\sqrt{x}" /> となるため、逆置換 <InlineMath math="t = \sqrt{x}" /> は使えない。置換積分の定理が使えるのは、被積分関数が <InlineMath math="f(\phi(t))\phi'(t)" /> の形をしている場合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">適用条件と注意点</h2>

            <p>
                上の証明で注目すべきは、「<InlineMath math="\phi(t)" /> は単調（増加または減少）でなくとも良い」という点です。<InlineMath math="t" /> が動くにつれて <InlineMath math="x" /> が途中で折り返したとしても、積分区間のキャンセレーション（同じ区間を逆向きに積分すると符号が反転して打ち消される性質）が自動的に働くため、最終的な等式は成立します。
            </p>

            <ContentBox type="remark" title="逆置換を行う際の単調性の要求">
                <p>
                    定理の形 <InlineMath math="\int f(x) dx \implies \int f(\phi(t)) \phi'(t) dt" /> に変数変換する場合は、<InlineMath math="\phi" /> が単調である必要はありません。
                </p>
                <p className="mt-4">
                    しかし、これを逆向きに利用して「積分の中に <InlineMath math="g(\psi(x)) \psi'(x)" /> のような塊を見つけて、新しい変数 <InlineMath math="u = \psi(x)" /> で置換する」という操作を行う場合、変換先の区間がただ一つに定まる必要から、関数の<strong>全単射性（すなわち狭義単調であること）</strong>が要求されるケースが多々あります。
                </p>
                <p className="mt-4">
                    また、広義積分（無限区間）において置換積分を行う場合は、端点の極限操作 <InlineMath math="\beta \to \infty" /> 等が置換した関数の極限と整合するか（たとえば <InlineMath math="\displaystyle \lim_{t \to \infty} \phi(t) = \infty" /> が成立するか）など、極限の追跡にさらなる注意を払う必要があります。
                </p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">広義積分への拡張</h2>

            <p>
                無限区間や特異点を含む広義積分でも、有限区間の結果に極限をとることで、置換積分が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 11.2-1 (広義積分の置換積分)">
                <p><InlineMath math="\phi" /> が <InlineMath math="(\alpha, \beta)" /> 上で狭義単調増加な <InlineMath math="C^1" /> 級関数で、<InlineMath math="\displaystyle \lim_{t \to \alpha+}\phi(t) = a" />、<InlineMath math="\displaystyle \lim_{t \to \beta-}\phi(t) = b" />（<InlineMath math="\pm\infty" /> でもよい）とし、<InlineMath math="f" /> が <InlineMath math="(a, b)" /> 上で連続であるとする。このとき、<InlineMath math="\displaystyle \int_a^bf(x)\,dx" /> が収束することと</p>
                <BlockMath math="\int_\alpha^\beta f(\phi(t))\phi'(t)\,dt" />
                <p className="mt-2">が収束することは同値であり、このとき両者は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha < s < u < \beta" /> に対して、有限区間の置換積分（Theorem 11.2-1）により</p>
                <BlockMath math="\int_{\phi(s)}^{\phi(u)}f(x)\,dx = \int_s^uf(\phi(t))\phi'(t)\,dt" />
                <p className="mt-2"><InlineMath math="\phi" /> は連続な狭義単調関数であるから、<InlineMath math="s \to \alpha+" />、<InlineMath math="u \to \beta-" /> のとき <InlineMath math="\phi(s) \to a" />、<InlineMath math="\phi(u) \to b" /> であり、<InlineMath math="(a, b)" /> の任意の部分区間はある <InlineMath math="[\phi(s), \phi(u)]" /> に含まれる。したがって、両辺の極限は一方が存在することと他方が存在することが同値で、値も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 11.2-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 11.2-3 (広義積分の置換積分)">
                <p><InlineMath math="\displaystyle \int_0^1\frac{dx}{\sqrt{x(1 - x)}}" /> は <InlineMath math="x = 0, 1" /> で特異である。<InlineMath math="x = \sin^2\theta" />（<InlineMath math="\theta \in (0, \pi/2)" />、狭義単調増加）とおくと、<InlineMath math="dx = 2\sin\theta\cos\theta\,d\theta" />、<InlineMath math="\sqrt{x(1 - x)} = \sin\theta\cos\theta" /> であるから、<InlineMath math="\displaystyle \int_0^{\pi/2}2\,d\theta = \pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「多変数の変数変換」について補足しておきます。
            </p>

            <ContentBox type="remark" title="多変数の変数変換">
                <p>置換関数の微分可能性、単調性、端点の対応は、置換積分を使うときに確認すべき点です。多変数関数の変数変換公式（ヤコビアン）は微分積分学で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「置換積分と変数変換の厳密な証明」の内容を、次にまとめます。続く §11.3 では「部分積分の厳密な証明と応用」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>置換積分の公式</strong>は、「微分の連鎖律（チェーンルール）」と「微積分の第2基本定理（定積分の計算）」を結合することで厳密に証明される。</li>
                    <li>形式的な記号操作 <InlineMath math="dx = \phi'(t) dt" /> は、連続な導関数の存在という保証のもとに機能している。</li>
                    <li>証明の過程からわかるように、変数変換に関する途中の増減の揺れ（非単調性）は、積分の符号キャンセルの性質によって自動的に吸収される。</li>
                    <li>置換積分は連鎖律と第2基本定理から示され、狭義単調な置換では広義積分にも拡張できる (Theorem 11.2-1、Proposition 11.2-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
