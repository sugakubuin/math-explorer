import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function RepresentationMatrix() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                数ベクトル空間でない一般のベクトル空間（例えば多項式の空間など）の間の線形写像は、一見すると行列による掛け算とは無関係に思えます。<br />
                しかし、各空間に<strong>「基底」を一つ固定</strong>してベクトルを「座標（数の列）」に直してあげると、どんな線形写像も完全に<strong>「行列を掛ける」という操作に翻訳</strong>できるのです。この行列を<strong>表現行列</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現行列の定義</h2>

            <p className="leading-relaxed">
                基底を固定すれば、ベクトルは座標ベクトルとして数の組で表せます。このとき、線形写像が座標ベクトルにどのように作用するかを記述する行列を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 （表現行列 / Representation Matrix）">
                <p>
                    <InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="V" /> と <InlineMath math="m" /> 次元ベクトル空間 <InlineMath math="W" /> の間の線形写像 <InlineMath math="f: V \to W" /> を考える。<br />
                    <InlineMath math="V" /> と <InlineMath math="W" /> にそれぞれ基底 <InlineMath math="B_V = \{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}" />, <InlineMath math="B_W = \{\boldsymbol{w}_1, \dots, \boldsymbol{w}_m\}" /> を固定する。
                </p>
                <p>
                    このとき、<InlineMath math="V" /> の各基底ベクトルの行き先 <InlineMath math="f(\boldsymbol{v}_j)" /> を <InlineMath math="W" /> の基底の線形結合で表す。
                </p>
                <BlockMath math="f(\boldsymbol{v}_j) = a_{1j}\boldsymbol{w}_1 + a_{2j}\boldsymbol{w}_2 + \dots + a_{mj}\boldsymbol{w}_m \quad (1 \leq j \leq n)" />
                <p>
                    これらの係数を列として並べた <InlineMath math="m \times n" /> 行列 <InlineMath math="A" />
                </p>
                <BlockMath math="A = \begin{pmatrix} a_{11} & a_{12} & \dots & a_{1n} \\ a_{21} & a_{22} & \dots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \dots & a_{mn} \end{pmatrix}" />
                <p>
                    を、基底 <InlineMath math="B_V, B_W" /> に関する <InlineMath math="f" /> の<b>表現行列</b>と呼ぶ。
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （※行ベクトル・列ベクトルの規約により転置で定義する流儀もあるが、本ドキュメントでは標準的な「係数を縦に並べる」列ベクトル方式を採用する）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 （表現行列の例）">
                <p><InlineMath math="f:\mathbb{R}^2\to\mathbb{R}^2" />、<InlineMath math="f(x,y)=(x+y,\,2y)" /> を標準基底について考える。<InlineMath math="f(\boldsymbol{e}_1)=(1,0)=1\cdot\boldsymbol{e}_1+0\cdot\boldsymbol{e}_2" />、<InlineMath math="f(\boldsymbol{e}_2)=(1,2)=1\cdot\boldsymbol{e}_1+2\cdot\boldsymbol{e}_2" /> であるから、各列に像の座標を並べて表現行列は <InlineMath math="A=\begin{pmatrix}1&1\\0&2\end{pmatrix}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                表現行列の意味を、座標ベクトルの変換という観点から補足します。
            </p>


            <ContentBox type="remark" title="表現行列の意味">
                <p>
                    あるベクトル <InlineMath math="\boldsymbol{x} \in V" /> が基底 <InlineMath math="B_V" /> に関して座標ベクトル <InlineMath math="\boldsymbol{x}_V = (x_1, \dots, x_n)^T" /> を持つとします。<br />
                    このとき、写像先のベクトル <InlineMath math="f(\boldsymbol{x}) \in W" /> の基底 <InlineMath math="B_W" /> に関する座標ベクトルを <InlineMath math="\boldsymbol{y}_W = (y_1, \dots, y_m)^T" /> とすると、次の関係が成り立ちます。
                </p>
                <BlockMath math="\boldsymbol{y}_W = A \boldsymbol{x}_V" />
                <p>
                    つまり、「抽象的なベクトルに写像 <InlineMath math="f" /> を施すこと」は、「その座標ベクトルに表現行列 <InlineMath math="A" /> を左から掛けること」に完全に翻訳されます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                表現行列を実際に求める手順を、いくつかの写像で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 3.4-2 （標準基底に関する表現行列）">
                <p><InlineMath math="f(x,y)=(x+y,\,x-y)" /> について、<InlineMath math="f(\boldsymbol{e}_1)=(1,1)" />、<InlineMath math="f(\boldsymbol{e}_2)=(1,-1)" /> であるから、標準基底に関する表現行列は <InlineMath math="\begin{pmatrix}1&1\\1&-1\end{pmatrix}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 （微分作用素の表現行列）">
                <p><InlineMath math="D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}" /> について、基底 <InlineMath math="(1,x,x^2)" /> と <InlineMath math="(1,x)" /> を用いると <InlineMath math="D(1)=0\mapsto(0,0)^T" />、<InlineMath math="D(x)=1\mapsto(1,0)^T" />、<InlineMath math="D(x^2)=2x\mapsto(0,2)^T" /> であるから、表現行列は <InlineMath math="\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合成写像の表現行列</h2>

            <p>
                表現行列が真の力を発揮するのは、関数（写像）の合成を考えるときです。<br />
                単なる関数の「代入」という操作が、なぜか「行列の積」という奇妙な（行と列を掛け合わせる）操作にピタリと一致するのです。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 （合成写像の表現行列）">
                <p>
                    3つのベクトル空間 <InlineMath math="U, V, W" /> と、それぞれの基底 <InlineMath math="E_U, E_V, E_W" /> を固定する。<br />
                    線形写像 <InlineMath math="f: U \to V" /> の表現行列を <InlineMath math="A" />、<InlineMath math="g: V \to W" /> の表現行列を <InlineMath math="B" /> とする。このとき、合成写像 <InlineMath math="g \circ f: U \to W" /> の基底 <InlineMath math="E_U, E_W" /> に関する表現行列は、行列の積 <InlineMath math="BA" /> となる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.4-1 は、基底を固定したとき、写像の合成が行列の積に対応することを述べています。座標ベクトルへの作用を2回続けて追うことで示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>各基底を <InlineMath math="E_U=\{\boldsymbol{u}_1,\dots\}" />、<InlineMath math="E_V=\{\boldsymbol{v}_1,\dots\}" />、<InlineMath math="E_W=\{\boldsymbol{w}_1,\dots\}" /> とする。表現行列の定義から <InlineMath math="\displaystyle f(\boldsymbol{u}_j)=\sum_ia_{ij}\boldsymbol{v}_i" />、<InlineMath math="\displaystyle g(\boldsymbol{v}_i)=\sum_kb_{ki}\boldsymbol{w}_k" /> である。<InlineMath math="g" /> の線形性より</p>
                <BlockMath math="\begin{aligned}(g\circ f)(\boldsymbol{u}_j)&=g\left(\sum_ia_{ij}\boldsymbol{v}_i\right)=\sum_ia_{ij}g(\boldsymbol{v}_i)\\&=\sum_ia_{ij}\sum_kb_{ki}\boldsymbol{w}_k=\sum_k\left(\sum_ib_{ki}a_{ij}\right)\boldsymbol{w}_k\end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\boldsymbol{w}_k" /> の係数 <InlineMath math="\displaystyle \sum_ib_{ki}a_{ij}" /> は <InlineMath math="BA" /> の <InlineMath math="(k,j)" /> 成分であるから、<InlineMath math="g\circ f" /> の表現行列は <InlineMath math="BA" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                回転と拡大の合成で、行列の積が写像の合成を表すことを確認します。
            </p>


            <ContentBox type="example" title="Example 3.4-4 （回転と拡大の合成）">
                <p><InlineMath math="f" /> を <InlineMath math="90^\circ" /> 回転 <InlineMath math="A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}" />、<InlineMath math="g" /> を <InlineMath math="2" /> 倍拡大 <InlineMath math="B=2I" /> とする。合成 <InlineMath math="g\circ f" /> の表現行列は <InlineMath math="BA=\begin{pmatrix}0&-2\\2&0\end{pmatrix}" /> であり、これは <InlineMath math="(1,0)\mapsto(0,1)\mapsto(0,2)" /> という合成の様子と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">逆写像の表現行列</h2>
            <ContentBox type="proposition" title="Proposition 3.4-2 （逆写像の表現行列）">
                <p>
                    線形写像 <InlineMath math="f: V \to W" /> が全単射（同型写像）であるとする。
                    <InlineMath math="f" /> の表現行列を <InlineMath math="A" /> とすると、<InlineMath math="A" /> は正則行列（逆行列を持つ）であり、逆写像 <InlineMath math="f^{-1}: W \to V" /> の表現行列は <InlineMath math="A^{-1}" /> に等しい。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                逆写像も線形であること、およびその表現行列が逆行列になることを、順に示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="f^{-1}" /> が線形であることを示す。<InlineMath math="\boldsymbol{w}_1,\boldsymbol{w}_2\in W" /> に対し <InlineMath math="f(f^{-1}(\boldsymbol{w}_1)+f^{-1}(\boldsymbol{w}_2))=\boldsymbol{w}_1+\boldsymbol{w}_2" /> であるから、<InlineMath math="f" /> が単射であることより <InlineMath math="f^{-1}(\boldsymbol{w}_1+\boldsymbol{w}_2)=f^{-1}(\boldsymbol{w}_1)+f^{-1}(\boldsymbol{w}_2)" /> である。同様に <InlineMath math="f(cf^{-1}(\boldsymbol{w}))=cboldsymbol{w}" /> より <InlineMath math="f^{-1}(c\boldsymbol{w})=cf^{-1}(\boldsymbol{w})" /> である。</p>
                <p className="mt-2"><InlineMath math="f^{-1}" /> の表現行列を <InlineMath math="X" /> とする。<InlineMath math="f^{-1}\circ f=\mathrm{id}_V" />、<InlineMath math="f\circ f^{-1}=\mathrm{id}_W" /> であり、恒等写像の表現行列は単位行列 <InlineMath math="I" /> であるから、Proposition 3.4-1 より <InlineMath math="XA=I" /> かつ <InlineMath math="AX=I" /> である。したがって <InlineMath math="A" /> は正則であり、<InlineMath math="X=A^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                回転行列の逆写像を、具体的に計算してみます。
            </p>


            <ContentBox type="example" title="Example 3.4-5 （逆写像の表現行列）">
                <p>回転行列 <InlineMath math="A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> は <InlineMath math="\det A=1\neq 0" /> で正則であり、逆行列は <InlineMath math="A^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> である。これは <InlineMath math="-90^\circ" /> 回転（逆回転）を表し、<InlineMath math="A^{-1}A=I" /> が確認できる。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「表現行列」を学びました。大切な点を次に整理します。続く §3.5 では「基底変換と表現行列の変換」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基底を固定すると、どんな線形写像も「座標ベクトルに行列を掛ける操作」に置き換えることができる。この行列を<strong>表現行列</strong>という（Definition 3.4-1）。</li>
                    <li>線形写像を順次適用すること（合成写像）は、その表現行列を掛け合わせる（行列の積）計算と完全に一致する（Proposition 3.4-1）。</li>
                    <li>全単射な線形写像の逆写像は、表現行列の逆行列を掛ける操作に一致する（Proposition 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
