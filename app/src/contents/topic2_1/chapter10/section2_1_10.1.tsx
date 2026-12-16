import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function AdjointOperatorDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                行列の世界で私たちが頻繁に用いる「転置（Transpose）」操作は、抽象的なベクトル空間と線形変換（作用素）の世界ではどのように解釈されるのでしょうか。<br />
                内積空間という舞台が整ったことで、この対応関係を「随伴作用素（Adjoint Operator）」という形で厳密に定義することができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴作用素の定義と存在・一意性</h2>

            <p>
                随伴作用素は、「内積の右側と左側で線形変換を移動させるとき、代償として変換自体がどう変化するか」を定義するものです。
            </p>

            <ContentBox type="definition" title="Definition 10.1-1 （随伴作用素 / Adjoint Operator）">
                <p>
                    <InlineMath math="V" /> を（実または複素）内積空間とし、<InlineMath math="T: V \to V" /> を線形変換（作用素）とする。<br />
                    このとき、<b>すべての</b> <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> に対して次の関係式を満たすような線形変換 <InlineMath math="T^*: V \to V" /> がもし存在すれば、それを <InlineMath math="T" /> の<b>随伴作用素（Adjoint Operator）</b>と呼ぶ。
                </p>
                <BlockMath math="\begin{aligned} \langle T(\boldsymbol{x}), \boldsymbol{y} \rangle &= \langle \boldsymbol{x}, T^*(\boldsymbol{y}) \rangle \\ &\quad \left( \text{または } \langle T\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T^*\boldsymbol{y} \rangle \right) \end{aligned}" />
                <p className="mt-2 text-sm text-slate-500">
                    ※ 数学分野（特に関数解析や量子力学など）によっては <InlineMath math="T^\dagger" /> （ダガー）という記号が使われることもある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 （行列による確認）">
                <p><InlineMath math="T=A=\begin{pmatrix}1&2\\3&4\end{pmatrix}" /> に対し <InlineMath math="T^*=A^T" /> とする。<InlineMath math="\boldsymbol{x}=\boldsymbol{e}_1" />、<InlineMath math="\boldsymbol{y}=\boldsymbol{e}_2" /> では、<InlineMath math="T\boldsymbol{x}=(1,3)^T" /> であるから <InlineMath math="\langle T\boldsymbol{x},\boldsymbol{y}\rangle=3" /> である。一方 <InlineMath math="T^*\boldsymbol{y}=A^T\boldsymbol{e}_2=(3,4)^T" /> であるから <InlineMath math="\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle=3" /> となり、定義の等式が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 10.1-1 では、行列の随伴が転置（複素行列では共役転置）として現れました。これを一般の有限次元内積空間で定式化すると、次の定理になります。
            </p>


            <ContentBox type="theorem" title="Theorem 10.1-1 （随伴作用素の存在と一意性）">
                <p>
                    <InlineMath math="V" /> が<strong>有限次元</strong>の内積空間であるとき、任意の線形変換 <InlineMath math="T" /> に対して、その随伴作用素 <InlineMath math="T^*" /> は<strong>必ずただ一つだけ存在する。</strong>
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 10.1-1 の証明は、正規直交基底を用いて随伴を具体的に構成する形で行います。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>正規直交基底 <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_n" /> をとる（Corollary 9.3-1）。まず任意の線形汎関数 <InlineMath math="f" /> が <InlineMath math="f(\boldsymbol{x})=\langle\boldsymbol{x},\boldsymbol{z}\rangle" /> の形に一意に表されることを示す（リースの表現定理）。<InlineMath math="\boldsymbol{z}=\sum\overline{f(\boldsymbol{u}_i)}\,\boldsymbol{u}_i" /> とおくと、Proposition 9.1-2 により <InlineMath math="\langle\boldsymbol{x},\boldsymbol{z}\rangle=\sum f(\boldsymbol{u}_i)\langle\boldsymbol{x},\boldsymbol{u}_i\rangle=f\left(\sum\langle\boldsymbol{x},\boldsymbol{u}_i\rangle\boldsymbol{u}_i\right)=f(\boldsymbol{x})" /> である。一意性は、<InlineMath math="\langle\boldsymbol{x},\boldsymbol{z}\rangle=\langle\boldsymbol{x},\boldsymbol{z}'\rangle" /> がすべての <InlineMath math="\boldsymbol{x}" /> で成り立つとき <InlineMath math="\boldsymbol{x}=\boldsymbol{z}-\boldsymbol{z}'" /> とすると <InlineMath math="\|\boldsymbol{z}-\boldsymbol{z}'\|^2=0" /> となることによる。</p>
                <p className="mt-2">各 <InlineMath math="\boldsymbol{y}" /> に対し <InlineMath math="\boldsymbol{x}\mapsto\langle T\boldsymbol{x},\boldsymbol{y}\rangle" /> は線形汎関数であるから、<InlineMath math="\langle T\boldsymbol{x},\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{z}\rangle" /> となる <InlineMath math="\boldsymbol{z}" /> がただ1つ存在する。この <InlineMath math="\boldsymbol{z}" /> を <InlineMath math="T^*\boldsymbol{y}" /> と定める。<InlineMath math="T^*" /> は線形である。実際、<InlineMath math="\langle\boldsymbol{x},T^*(c\boldsymbol{y}_1+\boldsymbol{y}_2)\rangle=\langle T\boldsymbol{x},c\boldsymbol{y}_1+\boldsymbol{y}_2\rangle=\overline{c}\langle T\boldsymbol{x},\boldsymbol{y}_1\rangle+\langle T\boldsymbol{x},\boldsymbol{y}_2\rangle=\langle\boldsymbol{x},cT^*\boldsymbol{y}_1+T^*\boldsymbol{y}_2\rangle" /> であり、一意性から <InlineMath math="T^*(c\boldsymbol{y}_1+\boldsymbol{y}_2)=cT^*\boldsymbol{y}_1+T^*\boldsymbol{y}_2" /> を得る。随伴作用素の一意性も、定義式を満たす <InlineMath math="T^*" /> の各値が上のように一意に定まることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                回転の随伴を具体的に計算し、随伴が逆回転になることを確かめましょう。
            </p>


            <ContentBox type="example" title="Example 10.1-2 （回転の随伴）">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="\theta" /> 回転 <InlineMath math="R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}" /> の随伴は転置 <InlineMath math="R_\theta^T=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}=R_{-\theta}" />、すなわち逆回転である。<InlineMath math="\theta=\pi/2" /> で確認すると、<InlineMath math="\boldsymbol{x}=\boldsymbol{e}_1" />、<InlineMath math="\boldsymbol{y}=\boldsymbol{e}_2" /> に対し <InlineMath math="R_{\pi/2}\boldsymbol{e}_1=\boldsymbol{e}_2" /> なので <InlineMath math="\langle R_{\pi/2}\boldsymbol{x},\boldsymbol{y}\rangle=1" /> であり、<InlineMath math="R_{-\pi/2}\boldsymbol{e}_2=\boldsymbol{e}_1" /> なので <InlineMath math="\langle\boldsymbol{x},R_{-\pi/2}\boldsymbol{y}\rangle=1" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列表現と共役転置</h2>

            <p>
                線形代数では「選んだ基底」によって抽象的な作用素を具体的な行列計算に落とし込むことができました。<br />
                正規直交基底を選んだ場合、随伴作用素 <InlineMath math="T^*" /> の行列表現は、元の行列の「転置」や「共役転置」と完全に一致します。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-1 （随伴作用素の行列表現）">
                <p>正規直交基底に関する <InlineMath math="T" /> の表現行列を <InlineMath math="A" /> とすると、<InlineMath math="T^*" /> の表現行列は共役転置 <InlineMath math="A^*=\overline{A}^T" /> である（実内積空間では転置 <InlineMath math="A^T" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規直交基底をとると、随伴作用素は行列の共役転置で表されます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>正規直交基底 <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_n" /> に関する <InlineMath math="T" /> の表現行列の成分は <InlineMath math="a_{ij}=\langle T\boldsymbol{u}_j,\boldsymbol{u}_i\rangle" /> である（Proposition 9.1-2）。<InlineMath math="T^*" /> の成分を <InlineMath math="b_{ij}" /> とすると、<InlineMath math="b_{ij}=\langle T^*\boldsymbol{u}_j,\boldsymbol{u}_i\rangle=\overline{\langle\boldsymbol{u}_i,T^*\boldsymbol{u}_j\rangle}=\overline{\langle T\boldsymbol{u}_i,\boldsymbol{u}_j\rangle}=\overline{a_{ji}}" /> となる。これは <InlineMath math="A" /> の共役転置の <InlineMath math="(i,j)" /> 成分である。基底が正規直交でない場合は <InlineMath math="a_{ij}" /> が内積で書けないため、この対応は一般には成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                複素行列の随伴を、具体的に求めてみましょう。
            </p>


            <ContentBox type="example" title="Example 10.1-3 （複素行列の随伴）">
                <p><InlineMath math="A=\begin{pmatrix}1&i\\2&3\end{pmatrix}" /> の共役転置は <InlineMath math="A^*=\begin{pmatrix}1&2\\-i&3\end{pmatrix}" /> である。<InlineMath math="\boldsymbol{x}=\boldsymbol{e}_2" />、<InlineMath math="\boldsymbol{y}=\boldsymbol{e}_1" /> とすると、<InlineMath math="A\boldsymbol{x}=(i,3)^T" /> より <InlineMath math="\langle A\boldsymbol{x},\boldsymbol{y}\rangle=i" /> であり、<InlineMath math="A^*\boldsymbol{y}=(1,-i)^T" /> より <InlineMath math="\langle\boldsymbol{x},A^*\boldsymbol{y}\rangle=0\cdot\overline{1}+1\cdot\overline{(-i)}=i" /> となり、一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">随伴作用素の代数的性質</h2>

            <ContentBox type="proposition" title="Proposition 10.1-2 （随伴の演算規則）">
                <p><InlineMath math="(S+T)^*=S^*+T^*" />、<InlineMath math="(cT)^*=\overline{c}\,T^*" />、<InlineMath math="(ST)^*=T^*S^*" />、</p>
                <BlockMath math="(T^*)^*=T" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                随伴の演算規則を、定義式と一意性から導きます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>定義式を使い、一意性から各等式を得る。<InlineMath math="\langle(S+T)\boldsymbol{x},\boldsymbol{y}\rangle=\langle S\boldsymbol{x},\boldsymbol{y}\rangle+\langle T\boldsymbol{x},\boldsymbol{y}\rangle=\langle\boldsymbol{x},(S^*+T^*)\boldsymbol{y}\rangle" />、<InlineMath math="\langle cT\boldsymbol{x},\boldsymbol{y}\rangle=c\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle=\langle\boldsymbol{x},\overline{c}T^*\boldsymbol{y}\rangle" />、<InlineMath math="\langle ST\boldsymbol{x},\boldsymbol{y}\rangle=\langle T\boldsymbol{x},S^*\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*S^*\boldsymbol{y}\rangle" /> である。最後に <InlineMath math="\langle T^*\boldsymbol{x},\boldsymbol{y}\rangle=\overline{\langle\boldsymbol{y},T^*\boldsymbol{x}\rangle}=\overline{\langle T\boldsymbol{y},\boldsymbol{x}\rangle}=\langle\boldsymbol{x},T\boldsymbol{y}\rangle" /> より <InlineMath math="(T^*)^*=T" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                積の随伴で順序が反転することを、具体的な行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 10.1-4 （積の随伴）">
                <p><InlineMath math="S=\begin{pmatrix}1&1\\0&1\end{pmatrix}" />、<InlineMath math="T=\begin{pmatrix}0&1\\1&0\end{pmatrix}" /> のとき <InlineMath math="ST=\begin{pmatrix}1&1\\1&0\end{pmatrix}" /> であり、<InlineMath math="(ST)^T=\begin{pmatrix}1&1\\1&0\end{pmatrix}" /> である。一方 <InlineMath math="T^TS^T=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}" /> となり、<InlineMath math="(ST)^*=T^*S^*" /> と一致する。順序が逆になる点に注意する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、随伴作用素が物理学で果たす役割を補足します。
            </p>


            <ContentBox type="remark" title="随伴と物理量">
                <p>量子力学では、物理量（観測できる量）を自己随伴作用素で表します。随伴は「転置の一般化」であり、内積を通して作用素の性質を調べるための基本的な道具です。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「随伴作用素の定義」を学びました。大切な点を次に整理します。続く §10.2 では「自己随伴・歪自己随伴・ユニタリ作用素」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積の左側（または右側）にかかっている作用素を、内積値を保ったまま反対側へ移動させたときに得られる作用素を<strong>随伴作用素</strong> <InlineMath math="T^*" /> という（Definition 10.1-1）。</li>
                    <li>有限次元空間であれば、随伴作用素は必ずただ一つ存在する（Theorem 10.1-1）。</li>
                    <li>正規直交基底を選んで行列で表現した場合、随伴作用素 <InlineMath math="T^*" /> は、元の行列の<strong>転置行列 <InlineMath math="A^T" /></strong>（複素数の場合は<strong>共役転置行列 <InlineMath math="A^*" /></strong>）に完全に一致する。</li>
                </ul>
            </ContentBox>
        </section >
    );
}
