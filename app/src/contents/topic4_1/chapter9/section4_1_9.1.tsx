import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompactOperatorsDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">無限次元では、有界な点列が収束部分列をもつとは限りません。有界列を、収束部分列をもつ列へ写す作用素がコンパクト作用素です。有限次元の行列に最も近い性質をもつ無限次元の作用素であり、積分方程式の理論の中心になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト作用素の定義</h2>
            <p className="leading-relaxed">以下、<InlineMath math="X, Y" /> はバナッハ空間とします。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (コンパクト作用素)">
                <p>線形作用素 <InlineMath math="T : X \to Y" /> が、<InlineMath math="X" /> の閉単位球 <InlineMath math="B_X" /> の像の閉包 <InlineMath math="\overline{T(B_X)}" /> がコンパクトになるという性質をもつとき、<b>コンパクト作用素（compact operator）</b>、または<b>完全連続作用素</b>という。コンパクト作用素の全体を <InlineMath math="K(X,Y)" /> と書き、<InlineMath math="K(X) = K(X,X)" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (有限階作用素)">
                <p>値域が有限次元の有界作用素を<b>有限階作用素（finite-rank operator）</b>という。<InlineMath math="T(B_X)" /> は有限次元空間の有界集合なので、閉包はコンパクトである（Corollary 1.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">定義は、点列の言葉に言い換えると使いやすくなります。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (点列による特徴づけ)">
                <p><InlineMath math="T" /> がコンパクトであることは、<InlineMath math="X" /> の任意の有界列 <InlineMath math="(x_n)" /> に対し、<InlineMath math="(Tx_n)" /> が収束部分列をもつことと同値である。コンパクト作用素は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>距離空間ではコンパクト性と点列コンパクト性は同じである。<InlineMath math="T" /> がコンパクトで <InlineMath math="\|x_n\| \le C" /> ならば、<InlineMath math="Tx_n/C \in T(B_X)" /> は収束部分列をもつ。逆に点列の条件があるとする。<InlineMath math="\overline{T(B_X)}" /> の列 <InlineMath math="(y_n)" /> に対し、<InlineMath math="\|y_n - Tx_n\| < 1/n" /> となる <InlineMath math="x_n \in B_X" /> をとれば、<InlineMath math="(Tx_n)" /> の収束部分列に対応して <InlineMath math="(y_n)" /> も収束する。コンパクト集合は有界なので、<InlineMath math="T" /> は有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">恒等作用素は、コンパクトでない作用素の代表です。</p>

            <ContentBox type="example" title="Example 9.1-2 (恒等作用素)">
                <p><InlineMath math="I : X \to X" /> がコンパクトであることは、閉単位球がコンパクトであること、すなわち <InlineMath math="\dim X < \infty" /> と同値である（Theorem 1.4-2）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分作用素と対角作用素</h2>
            <p className="leading-relaxed">連続な核をもつ積分作用素は、コンパクト作用素の基本例です。証明にはアスコリ＝アルツェラの定理を使います。</p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (連続核の積分作用素)">
                <p><InlineMath math="k" /> を <InlineMath math="[a,b]^2" /> 上の連続関数とする。次の積分作用素は <InlineMath math="C[a,b]" /> 上のコンパクト作用素である。</p>
                <BlockMath math="(Kf)(s) = \int_a^b k(s,t)f(t)\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|f\|_\infty \le 1" /> とする。<InlineMath math="|Kf(s)| \le (b-a)\max|k|" /> なので、<InlineMath math="K(B)" /> は一様有界である。また</p>
                <BlockMath math="\begin{aligned} &|Kf(s) - Kf(s')| \\ &\quad \le (b-a)\max_t |k(s,t) - k(s',t)| \end{aligned}" />
                <p>である。<InlineMath math="k" /> は一様連続なので、<InlineMath math="K(B)" /> は同程度連続である。アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）より、<InlineMath math="K(B)" /> の閉包はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">数列空間では、対角成分が <InlineMath math="0" /> に収束するかどうかが判定条件になります。</p>

            <ContentBox type="example" title="Example 9.1-3 (対角作用素)">
                <p><InlineMath math="\ell^2" /> の対角作用素 <InlineMath math="D x = (d_n x_n)" /> は、<InlineMath math="d_n \to 0" /> のときコンパクトである。逆に <InlineMath math="d_n \not\to 0" /> ならば、ある <InlineMath math="c > 0" /> と無限個の <InlineMath math="n" /> で <InlineMath math="|d_n| \ge c" /> となり、その <InlineMath math="De_n = d_ne_n" /> は互いに <InlineMath math="\sqrt{2}c" /> 以上離れるので、コンパクトでない。<InlineMath math="d_n \to 0" /> の場合の証明は次節の Theorem 9.2-2 による。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱収束列を強収束列に写す</h2>
            <p className="leading-relaxed">コンパクト作用素は、収束の強さを改善します。</p>

            <ContentBox type="theorem" title="Theorem 9.1-2 (弱収束の改善)">
                <p><InlineMath math="T \in K(X,Y)" /> とし、<InlineMath math="x_n \rightharpoonup x" /> とする。このとき <InlineMath math="Tx_n \to Tx" />（ノルム収束）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弱収束列は有界である（Theorem 5.3-1）。また <InlineMath math="g \in Y^\ast" /> に対し <InlineMath math="g(Tx_n) = (g\circ T)(x_n) \to g(Tx)" /> なので <InlineMath math="Tx_n \rightharpoonup Tx" /> である。<InlineMath math="Tx_n" /> が <InlineMath math="Tx" /> にノルム収束しないとすると、<InlineMath math="\|Tx_n - Tx\| \ge \varepsilon" /> となる部分列がある。コンパクト性より、さらに部分列が <InlineMath math="y" /> にノルム収束する。ノルム収束は弱収束を含むので、弱極限の一意性から <InlineMath math="y = Tx" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">反射的な空間では、逆も成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 9.1-1 (反射的な場合の特徴づけ)">
                <p><InlineMath math="X" /> が反射的ならば、<InlineMath math="T \in B(X,Y)" /> がコンパクトであることは、弱収束列をノルム収束列に写すことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Theorem 9.1-2 である。十分性を示す。反射的な空間の有界列は弱収束部分列をもつ（Theorem 5.4-4）。その像はノルム収束するので、Proposition 9.1-1 より <InlineMath math="T" /> はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理の使い方として、正規直交列の場合を挙げます。</p>

            <ContentBox type="example" title="Example 9.1-4 (正規直交列の像)">
                <p>ヒルベルト空間のコンパクト作用素 <InlineMath math="T" /> と正規直交列 <InlineMath math="(e_n)" /> に対し、<InlineMath math="e_n \rightharpoonup 0" /> なので <InlineMath math="\|Te_n\| \to 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="名前の由来">
                <p>古くは「弱収束列をノルム収束列に写す」作用素を完全連続と呼びました。反射的な空間ではコンパクト性と一致しますが、一般には異なります。たとえば <InlineMath math="\ell^1" /> の恒等作用素は、シュールの定理により弱収束列をノルム収束列に写しますが、コンパクトではありません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単位球の像の閉包がコンパクトな作用素をコンパクト作用素という（Definition 9.1-1）。</li>
                    <li>有限階作用素と連続核の積分作用素はコンパクトである（Theorem 9.1-1）。</li>
                    <li>コンパクト作用素は弱収束列をノルム収束列に写す（Theorem 9.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
