import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig11_3_1 } from '../figures/Figures';

export default function SpectralTheoremSymmetric() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節までの準備により、「実対称行列の固有値はすべて実数になる（§11.1）」ことと、「異なる固有値に属する固有ベクトルは互いに直交する（§11.2）」ことが証明されました。<br />
                これら2つの強力な事実を結びつけることで、線形代数学における中心的な定理である<strong>「スペクトル定理（Spectral Theorem）」</strong>がその姿を現します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル定理（実対称行列版）</h2>

            <p>
                一般の行列が対角化可能であるためには「代数的重複度と幾何的重複度が一致する」などの複雑な条件をクリアする必要がありました。<br />
                しかし、実対称行列（自己随伴作用素）という性質をもつ行列に対しては、そのような心配は一切無用です。どんな実対称行列であっても、必ず<strong>直交行列</strong>（ユニタリ作用素）を用いて対角化することができます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.3-1 （実対称行列のスペクトル定理 / Spectral Theorem）">
                <p>実正方行列 <InlineMath math="A" /> が直交行列 <InlineMath math="Q" /> により <InlineMath math="Q^TAQ" /> が対角行列となる（直交対角化可能）ことは、<InlineMath math="A" /> が対称行列であることと同値である。このとき対角成分は <InlineMath math="A" /> の固有値（重複を込めて <InlineMath math="n" /> 個）であり、<InlineMath math="Q" /> の各列は対応する正規直交な固有ベクトルである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                必要性は転置をとるだけで得られ、十分性は前節までの2つの結果を組み合わせて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。<InlineMath math="Q^TAQ=D" /> なら <InlineMath math="A=QDQ^T" /> であり、転置をとると <InlineMath math="A^T=(Q^T)^TD^TQ^T=QDQ^T=A" /> となるので <InlineMath math="A" /> は対称である。</p>
                <p className="mt-2">十分性を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n=1" /> のときは <InlineMath math="Q=(1)" /> とすればよい。<InlineMath math="n\geq 2" /> とし、<InlineMath math="A" /> を実対称行列とする。Theorem 11.1-1 により固有値 <InlineMath math="\lambda_1" /> は実数であり、<InlineMath math="A-\lambda_1I" /> は特異な実行列であるから実の固有ベクトルが存在する。これを正規化して <InlineMath math="\boldsymbol{q}_1" /> とする。<InlineMath math="W=\boldsymbol{q}_1^\perp" />（<InlineMath math="n-1" /> 次元）の元 <InlineMath math="\boldsymbol{w}" /> に対し、<InlineMath math="\langle A\boldsymbol{w},\boldsymbol{q}_1\rangle=\langle\boldsymbol{w},A\boldsymbol{q}_1\rangle=\lambda_1\langle\boldsymbol{w},\boldsymbol{q}_1\rangle=0" /> であるから <InlineMath math="AW\subset W" /> である。</p>
                <p className="mt-2"><InlineMath math="W" /> の正規直交基底（Corollary 9.3-1）を列にもつ <InlineMath math="n\times(n-1)" /> 行列を <InlineMath math="B" /> とする（<InlineMath math="B^TB=I" />）。<InlineMath math="AW\subset W" /> より <InlineMath math="AB=BA'" />（<InlineMath math="A'=B^TAB" />）が成り立ち、<InlineMath math="A'^T=B^TA^TB=A'" /> は <InlineMath math="(n-1)" /> 次の実対称行列である。帰納法の仮定により <InlineMath math="A'=Q'D'Q'^T" />（<InlineMath math="Q'" /> は直交行列、<InlineMath math="D'" /> は対角行列）と書ける。<InlineMath math="Q=(\boldsymbol{q}_1,\,BQ')" /> とおくと、列は正規直交で <InlineMath math="\boldsymbol{q}_1\perp W" /> であるから <InlineMath math="Q" /> は直交行列であり、<InlineMath math="AQ=(\lambda_1\boldsymbol{q}_1,\,BA'Q')=(\lambda_1\boldsymbol{q}_1,\,BQ'D')=Q\begin{pmatrix}\lambda_1&0\\0&D'\end{pmatrix}" /> となる。したがって <InlineMath math="Q^TAQ" /> は対角行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直交対角化を、具体的な2次の行列で実行してみましょう。
            </p>


            <ContentBox type="example" title="Example 11.3-1 （2次の直交対角化）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の固有値 <InlineMath math="3,1" /> の単位固有ベクトル <InlineMath math="(1,1)^T/\sqrt{2}" />、<InlineMath math="(1,-1)^T/\sqrt{2}" /> を並べた <InlineMath math="Q=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}" /> は直交行列であり、<InlineMath math="AQ=\frac{1}{\sqrt{2}}\begin{pmatrix}3&1\\3&-1\end{pmatrix}=Q\,\mathrm{diag}(3,1)" /> であるから、<InlineMath math="Q^TAQ=\mathrm{diag}(3,1)" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-2 （重複固有値をもつ例）">
                <p><InlineMath math="A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}" /> に対し、列が <InlineMath math="(1,1,1)^T/\sqrt{3}" />、<InlineMath math="(1,-1,0)^T/\sqrt{2}" />、<InlineMath math="(1,1,-2)^T/\sqrt{6}" /> の行列を <InlineMath math="Q" /> とする。これらは互いに直交する単位ベクトルであり、<InlineMath math="A(1,1,1)^T=2(1,1,1)^T" />、<InlineMath math="A(1,-1,0)^T=-(1,-1,0)^T" />、<InlineMath math="A(1,1,-2)^T=-(1,1,-2)^T" /> であるから、<InlineMath math="Q^TAQ=\mathrm{diag}(2,-1,-1)" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-3 （直交対角化できない例）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> は対称でない。実際、Example 6.1-2 と同様に固有空間が1次元しかなく、対角化可能でもない。</p>
            </ContentBox>



            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">応用と意味</h2>

            <ContentBox type="proposition" title="Proposition 11.3-1 （対称行列の冪と逆行列）">
                <p><InlineMath math="A=QDQ^T" />（<InlineMath math="Q" /> は直交行列、<InlineMath math="D" /> は対角行列）のとき、</p>
                <BlockMath math="A^k=QD^kQ^T" />
                <p>が成り立つ。<InlineMath math="A" /> が正則ならば <InlineMath math="A^{-1}=QD^{-1}Q^T" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                冪や逆行列が対角化から簡単に求まる理由は、直交行列の性質 <InlineMath math="Q^TQ=I" /> により、中間の <InlineMath math="Q^TQ" /> がすべて消えることにあります。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q^TQ=I" /> であるから、<InlineMath math="A^k=(QDQ^T)(QDQ^T)\cdots(QDQ^T)" /> では隣り合う <InlineMath math="Q^TQ" /> が消えて <InlineMath math="QD^kQ^T" /> となる。<InlineMath math="A" /> が正則なら <InlineMath math="D" /> の対角成分はすべて零でなく <InlineMath math="D" /> は正則であり、<InlineMath math="(QD^{-1}Q^T)(QDQ^T)=QD^{-1}DQ^T=I" /> より <InlineMath math="A^{-1}=QD^{-1}Q^T" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                冪の計算を、Example 11.3-1 の行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 11.3-4 （冪の計算）">
                <p>Example 11.3-1 の <InlineMath math="A" /> について <InlineMath math="A^2=Q\,\mathrm{diag}(9,1)\,Q^T=\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}9&0\\0&1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}10&8\\8&10\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}" /> である。直接計算した <InlineMath math="A^2=\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                スペクトル定理の幾何学的な意味を補足します。
            </p>

            <ContentBox type="remark" title="スペクトル定理の幾何学的・物理的意味">
                <p>
                    「対角化」とは元の複雑な行列を、独立した「各軸方向への単なる定数倍」へと分解することでした。<br />
                    そして「直交行列による対角化（<InlineMath math="Q^T A Q" />）」とは、元の空間を切り刻むことなく<strong>「そのまま全体を回転（または鏡映（きょうえい）、つまり鏡に映したような折り返し）させる座標変換」</strong>だけで、行列を最もシンプルな対角行列の形にできることを意味します。
                </p>
                <p>
                    つまりスペクトル定理は、<strong>「どんな実対称行列であっても、空間の座標軸をうまく回転（直交変換）させてやるだけで、すべての成分が各軸方向への単純な『伸び縮み（固有値倍）』に分解できる」</strong>という事実を述べています。<br />
                    （これは、後で学ぶ主成分分析（PCA）の数学的基礎そのものです。）
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 11.3-1 の行列 <InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> で、この「伸び縮み」を図で見てみます。<InlineMath math="A" /> は単位円を楕円に写しますが、その楕円の長軸と短軸は、固有ベクトル <InlineMath math="\boldsymbol{v}_1=(1,1)^T/\sqrt{2}" />、<InlineMath math="\boldsymbol{v}_2=(1,-1)^T/\sqrt{2}" /> の方向を向いています。長半軸・短半軸の長さは、それぞれ固有値 <InlineMath math="3" /> と <InlineMath math="1" /> です。2本の軸が直交していることが、固有ベクトルの直交性（§11.2）に対応しています。
            </p>

            <Figure label="Figure 11.3-1" caption={<><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> による単位円（点線）の像（青の楕円）。楕円の軸は固有ベクトル <InlineMath math="\boldsymbol{v}_1" />（赤、固有値 <InlineMath math="3" />）と <InlineMath math="\boldsymbol{v}_2" />（緑、固有値 <InlineMath math="1" />）の方向で、互いに直交する。</>}>
                <Fig11_3_1 />
            </Figure>



            <p className="leading-relaxed">
                以上で「スペクトル定理（実対称行列版）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §11.4 では「エルミート行列と正規行列」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実対称行列は、重解を持つ持たないに関わらず、必ず<strong>直交行列を用いて対角化</strong>することができる（Theorem 11.3-1：スペクトル定理）。</li>
                    <li>この対角化に使われる直交行列 <InlineMath math="Q" /> の各列は、元の行列の「正規化された互いに直交する固有ベクトル」である。</li>
                    <li>スペクトル定理により、対称行列による変換は「座標系の回転」＋「各軸方向への独立した伸縮」として完全に幾何学的に理解できるようになる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
