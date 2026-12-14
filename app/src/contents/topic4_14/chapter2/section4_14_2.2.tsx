import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_2_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見た反可換な行列の関係は、特定の行列に固有のものではありません。必要なのは、ベクトル <InlineMath math="v" /> の2乗がスカラー <InlineMath math="q(v)" /> になる、という一つの規則だけです。そこで、この規則だけを満たす「いちばん自由な」代数を作ります。作り方は、対称代数や外積代数と同じく、テンソル代数を両側イデアルで割る方法です。</p>

            <p className="leading-relaxed">外積代数の関係式 <InlineMath math="v \otimes v" /> との違いは、定数項 <InlineMath math="-q(v)" /> が付いていることだけです。しかしこの定数項のために、生成元が斉次でなくなり、次数による分解は失われます。代わりに残るのは、偶数次と奇数次の区別です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と普遍性</h2>

            <p className="leading-relaxed">定義は次のとおりです。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (クリフォード代数)">
                <p><InlineMath math="(V, q)" /> を二次空間とし、<InlineMath math="v \otimes v - q(v) \cdot 1" />（<InlineMath math="v \in V" />）全体で生成される <InlineMath math="T(V)" /> の両側イデアルを <InlineMath math="I_q" /> とする。剰余環</p>
                <BlockMath math="\mathrm{Cl}(V, q) = T(V) / I_q" />
                <p className="mt-2">を <InlineMath math="(V, q)" /> の<b>クリフォード代数</b>（Clifford algebra）という。<InlineMath math="C(V, q)" />、<InlineMath math="\mathrm{C}\ell(V, q)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (零形式と1次元の場合)">
                <p><InlineMath math="q = 0" /> ならば <InlineMath math="I_q" /> は外積代数を定めるイデアルなので、<InlineMath math="\mathrm{Cl}(V, 0) = \Lambda(V)" /> である。また <InlineMath math="V = Ke" />、<InlineMath math="q(e) = a" /> のときは、<InlineMath math="T(V) \cong K[x]" /> のもとで <InlineMath math="I_q" /> は <InlineMath math="x^2 - a" /> で生成されるから</p>
                <BlockMath math="\mathrm{Cl}(V, q) \cong K[x] / (x^2 - a)" />
                <p className="mt-2">となり、次元は <InlineMath math="2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">クリフォード代数の中では、ベクトルの間に次の関係が成り立ちます。2番目の式は、直交するベクトルが反可換であることを表しています。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (基本関係式)">
                <p><InlineMath math="\mathrm{Cl}(V, q)" /> の中で、<InlineMath math="v, w \in V" /> の像について</p>
                <BlockMath math="\begin{aligned} v^2 &= q(v), \\ v w + w v &= 2 B(v, w) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は定義そのものである。<InlineMath math="(v + w)^2 = q(v+w)" /> の左辺は <InlineMath math="v^2 + vw + wv + w^2" /> であり、右辺から <InlineMath math="q(v) + q(w)" /> を引くと <InlineMath math="2B(v, w)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">普遍性は、外積代数の場合の自然な一般化です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (クリフォード代数の普遍性)">
                <p><InlineMath math="A" /> を <InlineMath math="K" />-代数とし、線形写像 <InlineMath math="f : V \to A" /> がすべての <InlineMath math="v \in V" /> で</p>
                <BlockMath math="f(v)^2 = q(v) \cdot 1" />
                <p className="mt-2">を満たすとする。このとき、<InlineMath math="f" /> を延長する代数準同型 <InlineMath math="\mathrm{Cl}(V, q) \to A" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を延長する代数準同型 <InlineMath math="\tilde{f} : T(V) \to A" /> をとると</p>
                <BlockMath math="\tilde{f}(v \otimes v - q(v)) = f(v)^2 - q(v) = 0" />
                <p className="mt-2">である。よって <InlineMath math="\tilde{f}" /> は <InlineMath math="\mathrm{Cl}(V, q)" /> からの準同型を誘導する。<InlineMath math="\mathrm{Cl}(V, q)" /> は <InlineMath math="V" /> の像で生成されるので、一意的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">なお、この時点では、自然な写像 <InlineMath math="V \to \mathrm{Cl}(V, q)" /> が単射かどうかも、<InlineMath math="\mathrm{Cl}(V, q)" /> が <InlineMath math="0" /> でないかどうかも、まだ分かっていません。イデアルで割りすぎて、すべてがつぶれてしまう可能性を排除できていないからです。この点は次の節で解決します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偶奇の分解と転置</h2>

            <p className="leading-relaxed">普遍性を使うと、クリフォード代数の上の大切な写像が、一行の確認で作れます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (次数対合と偶奇の分解)">
                <p><InlineMath math="v \mapsto -v" /> を延長する自己同型 <InlineMath math="\alpha : \mathrm{Cl}(V, q) \to \mathrm{Cl}(V, q)" /> がただ一つ存在し、<InlineMath math="\alpha^2 = \mathrm{id}" /> を満たす。<InlineMath math="\alpha" /> の固有値 <InlineMath math="1, -1" /> の固有空間を <InlineMath math="\mathrm{Cl}^0" />、<InlineMath math="\mathrm{Cl}^1" /> とすると</p>
                <BlockMath math="\mathrm{Cl}(V, q) = \mathrm{Cl}^0 \oplus \mathrm{Cl}^1" />
                <p className="mt-2">であり、添字を <InlineMath math="2" /> を法として考えて <InlineMath math="\mathrm{Cl}^i \mathrm{Cl}^j \subset \mathrm{Cl}^{i+j}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(v) = -v" /> は <InlineMath math="f(v)^2 = q(v)" /> を満たすので、普遍性から <InlineMath math="\alpha" /> が得られる。<InlineMath math="\alpha^2" /> は <InlineMath math="V" /> 上で恒等写像だから、一意性により <InlineMath math="\alpha^2 = \mathrm{id}" /> である。</p>
                <p className="mt-2">標数が <InlineMath math="2" /> でないので、<InlineMath math="x = \dfrac{x + \alpha x}{2} + \dfrac{x - \alpha x}{2}" /> という分解ができる。積の包含は、<InlineMath math="\alpha" /> が代数準同型であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\alpha" /> を<b>次数対合</b>（grade involution）、<InlineMath math="\mathrm{Cl}^0" /> の元を偶元、<InlineMath math="\mathrm{Cl}^1" /> の元を奇元と呼びます。<InlineMath math="\mathrm{Cl}^0" /> は部分代数で、偶数個のベクトルの積で張られます。もう一つの写像は、積の順序を逆にするものです。</p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (転置)">
                <p><InlineMath math="v^{t} = v" />（<InlineMath math="v \in V" />）を満たし、<InlineMath math="(xy)^{t} = y^{t} x^{t}" /> となる線形写像 <InlineMath math="x \mapsto x^{t}" /> がただ一つ存在する。さらに <InlineMath math="(x^{t})^{t} = x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Cl}(V, q)" /> の積を <InlineMath math="x * y = yx" /> に取り替えた代数（反対代数）を <InlineMath math="A" /> とする。<InlineMath math="V \to A" /> の包含は <InlineMath math="v * v = q(v)" /> を満たすので、普遍性から代数準同型 <InlineMath math="\mathrm{Cl}(V, q) \to A" /> が得られる。これが求める写像である。<InlineMath math="x \mapsto (x^t)^t" /> は <InlineMath math="V" /> 上で恒等写像である代数準同型なので、恒等写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的には、ベクトルの積に対して <InlineMath math="(v_1 v_2 \cdots v_k)^{t} = v_k \cdots v_2 v_1" /> となります。次数対合と転置は、第3章でスピン群を定義するときに中心的な役割を果たします。</p>

            <ContentBox type="remark" title="等長変換の作用">
                <p>次数対合の構成は、<InlineMath math="v \mapsto -v" /> が等長変換であることだけを使いました。同じ理由で、任意の <InlineMath math="g \in O(V, q)" /> は <InlineMath math="\mathrm{Cl}(V, q)" /> の代数自己同型に延長されます。直交群は、クリフォード代数の上に自然に作用するのです。第3章では逆に、この作用がクリフォード代数の内側の元との掛け算で実現できることを示します。</p>
            </ContentBox>

            <p className="leading-relaxed">定義と普遍性が整ったので、残る課題はクリフォード代数の大きさを調べることです。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Cl}(V, q) = T(V)/I_q" /> であり、ベクトルは <InlineMath math="v^2 = q(v)" /> を満たす。</li>
                    <li>直交するベクトルは反可換である。</li>
                    <li><InlineMath math="f(v)^2 = q(v)" /> を満たす線形写像は、代数準同型に延長される。</li>
                    <li>次数対合により <InlineMath math="\mathrm{Cl}^0 \oplus \mathrm{Cl}^1" /> に分解し、転置は積の順序を逆にする。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
