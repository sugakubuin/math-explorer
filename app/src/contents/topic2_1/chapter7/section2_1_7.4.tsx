import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function JordanBasisConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では「どのような形のジョルダン細胞が並ぶか（つまりジョルダン標準形 <InlineMath math="J" /> の形）」を決定する方法を見ました。<br />
                しかし、実際に行列 <InlineMath math="P" /> を構成して <InlineMath math="A = P J P^{-1}" /> という対角化（の拡張としての変換）を完成させるためには、一般化固有ベクトルを正しく探し出して<strong>ジョルダン基底</strong>と呼ばれる特別な基底のセットを作る必要があります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン基底</h2>

            <p className="leading-relaxed">
                ジョルダン標準形 <InlineMath math="J" /> の形が決まっても、<InlineMath math="A=PJP^{-1}" /> を満たす変換行列 <InlineMath math="P" /> を具体的に求められなければ、変換は完成しません。この <InlineMath math="P" /> の列に並べる基底に、名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 （ジョルダン基底 / Jordan Basis）">
                <p>
                    行列 <InlineMath math="A" /> について、空間の基底 <InlineMath math="\{ \boldsymbol{p}_1, \boldsymbol{p}_2, \dots, \boldsymbol{p}_n \}" /> が、<InlineMath math="A" /> の各ジョルダン細胞に対応する「一般化固有ベクトルの鎖（Chain）」をちょうど過不足なく集めたものになっているとき、これを<b>ジョルダン基底</b>と呼ぶ。
                </p>
                <p>
                    すなわち、ある固有値 <InlineMath math="\lambda" /> のサイズ <InlineMath math="k" /> のジョルダン細胞に対応する基底の組 <InlineMath math="\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}" /> は、次のような鎖の連鎖関係（シフト）を満たさなければならない。
                </p>
                <BlockMath math="(A - \lambda I)\boldsymbol{v}_j = \boldsymbol{v}_{j-1} \quad (j = 2, 3, \dots, k)" />
                <BlockMath math="(A - \lambda I)\boldsymbol{v}_1 = \boldsymbol{0}" />
                <p>
                    このベクトルを<b>左から右へ</b>（<InlineMath math="\boldsymbol{v}_1" /> から <InlineMath math="\boldsymbol{v}_k" /> へ）、つまり「真の固有ベクトルから順にランクが高いベクトルへ向けて」行列 <InlineMath math="P" /> の列として並べることで、正しくジョルダン細胞 <InlineMath math="J_k(\lambda)" /> が対角線上に得られる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 （ジョルダン基底の例）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\0&2\end{pmatrix}" /> では、<InlineMath math="\boldsymbol{v}_2=(0,1)^T" /> に対して <InlineMath math="(A-2I)\boldsymbol{v}_2=(1,0)^T=\boldsymbol{v}_1" />、<InlineMath math="(A-2I)\boldsymbol{v}_1=\boldsymbol{0}" /> となるので、<InlineMath math="\boldsymbol{v}_1,\boldsymbol{v}_2" /> はサイズ <InlineMath math="2" /> の鎖をなし、<InlineMath math="\{\boldsymbol{v}_1,\boldsymbol{v}_2\}" /> はジョルダン基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ジョルダン基底を作る際には、一般化固有ベクトルから作った鎖が線形独立になることが根拠になります。この事実を述べておきます。
            </p>


            <ContentBox type="proposition" title="Proposition 7.4-1 （鎖の線形独立性）">
                <p>階数 <InlineMath math="k" /> の一般化固有ベクトル <InlineMath math="\boldsymbol{v}" /> から作る鎖 <InlineMath math="\boldsymbol{v},(A-\lambda I)\boldsymbol{v},\dots,(A-\lambda I)^{k-1}\boldsymbol{v}" /> は線形独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                鎖の線形独立性を、<InlineMath math="N=A-\lambda I" /> を繰り返し掛けることで示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N=A-\lambda I" /> とし、<InlineMath math="\displaystyle \sum_{j=0}^{k-1}c_jN^j\boldsymbol{v}=\boldsymbol{0}" /> とする。両辺に <InlineMath math="N^{k-1}" /> を作用させると、<InlineMath math="N^k\boldsymbol{v}=\boldsymbol{0}" /> より <InlineMath math="c_0N^{k-1}\boldsymbol{v}=\boldsymbol{0}" /> となり、<InlineMath math="N^{k-1}\boldsymbol{v}\neq\boldsymbol{0}" /> から <InlineMath math="c_0=0" /> を得る。次に <InlineMath math="N^{k-2}" /> を作用させると <InlineMath math="c_1N^{k-1}\boldsymbol{v}=\boldsymbol{0}" /> から <InlineMath math="c_1=0" /> となる。以下同様に <InlineMath math="c_2,\dots,c_{k-1}" /> が順に <InlineMath math="0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構成の計算例</h2>

            <p>
                ジョルダン基底の構成は、「広義固有空間を計算して、そこから一番ランクの高いベクトルを見つけ出し、順次 <InlineMath math="(A - \lambda I)" /> を掛けて鎖を下っていく」という「トップダウン方式」が一般的です。
            </p>


            <ContentBox type="example" title="Example 7.4-2 （2次行列のジョルダン基底）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}" /> の特性多項式は <InlineMath math="t^2-4t+4=(t-2)^2" /> である。<InlineMath math="A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}" /> の核は <InlineMath math="x=y" /> を満たすベクトル全体で1次元であるから、細胞は <InlineMath math="J_2(2)" /> の1つである。<InlineMath math="\boldsymbol{v}_2=(1,0)^T" /> とすると <InlineMath math="\boldsymbol{v}_1=(A-2I)\boldsymbol{v}_2=(-1,-1)^T" /> は固有ベクトルであり、<InlineMath math="(A-2I)\boldsymbol{v}_1=\boldsymbol{0}" /> を満たす。<InlineMath math="P=(\boldsymbol{v}_1,\boldsymbol{v}_2)=\begin{pmatrix}-1&1\\-1&0\end{pmatrix}" /> とすると <InlineMath math="\det P=1" />、<InlineMath math="P^{-1}=\begin{pmatrix}0&-1\\1&-1\end{pmatrix}" /> であり、<InlineMath math="AP=\begin{pmatrix}-2&1\\-2&-1\end{pmatrix}" /> は <InlineMath math="P\begin{pmatrix}2&1\\0&2\end{pmatrix}" /> に等しいので、<InlineMath math="P^{-1}AP=J_2(2)" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 （一般化固有ベクトルを用いたジョルダン基底の構成）">
                <p>次の行列 <InlineMath math="A" /> のジョルダン標準形 <InlineMath math="J" /> と、それを与える変換行列（ジョルダン基底） <InlineMath math="P" /> を求める。</p>
                <BlockMath math="A = \begin{pmatrix} 3 & -1 & 1 \\ 2 & 0 & 1 \\ 1 & -1 & 2 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-4 mb-2">Step 1: 固有値の確認</h3>
                <p>特性多項式を計算する。</p>
                <BlockMath math="\Phi_A(t) = \det(tI - A) = (t - 1)(t - 2)^2" />
                <p>
                    よって、固有値は <InlineMath math="\lambda_1 = 1" />（代数的重複度 1）と <InlineMath math="\lambda_2 = 2" />（代数的重複度 2）である。
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 2: 各固有値の幾何的重複度（固有ベクトル）</h3>
                <p className="font-bold"><InlineMath math="\lambda_1 = 1" /> について</p>
                <p><InlineMath math="(A - I)\boldsymbol{v} = \boldsymbol{0}" /> を解くと固有ベクトル <InlineMath math="\boldsymbol{v}_1 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}" /> が得られる。</p>

                <p className="font-bold mt-4"><InlineMath math="\lambda_2 = 2" /> について</p>
                <p>代数的重複度が2なので、幾何的重複度が2なら対角化可能、1ならジョルダン標準形になる。</p>
                <BlockMath math="A - 2I = \begin{pmatrix} 1 & -1 & 1 \\ 2 & -2 & 1 \\ 1 & -1 & 0 \end{pmatrix}" />
                <p>
                    <InlineMath math="(A - 2I)\boldsymbol{v} = \boldsymbol{0}" /> を解くと、<InlineMath math="x - y + z = 0" /> かつ <InlineMath math="x - y = 0" />（つまり <InlineMath math="z = 0, x = y" />）となるため、固有ベクトルは <InlineMath math="\boldsymbol{p}_2 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}" /> の<strong>1本しか得られない</strong>。<br />
                    （幾何的重複度 <InlineMath math="1 <" /> 代数的重複度 <InlineMath math="2" /> より、この行列は対角化できない。）
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 3: ジョルダン細胞の形の特定</h3>
                <p>
                    <InlineMath math="\lambda_1 = 1" /> は重複度1なので、1次の細胞 <InlineMath math="J_1(1) = (1)" /> が1つである。<br />
                    <InlineMath math="\lambda_2 = 2" /> は合計サイズが2で、細胞の個数が1（固有ベクトルが1本だから）なので、2次の細胞 <InlineMath math="J_2(2) = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}" /> が1つあることが確定する。
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 4: 一般化固有ベクトルの探索（鎖の構成）</h3>
                <p>
                    <InlineMath math="\lambda_2 = 2" /> に対する2つ目の基底（ランク2の一般化固有ベクトル） <InlineMath math="\boldsymbol{p}_3" /> を見つけるため、<InlineMath math="(A - 2I)^2\boldsymbol{v} = \boldsymbol{0}" /> の空間へ拡張する方法もあるが、より実践的には<strong>「鎖を逆にたどる方程式」<InlineMath math="(A - 2I)\boldsymbol{p}_3 = \boldsymbol{p}_2" /></strong> を直接解く方が計算が少なく確実である。
                </p>
                <BlockMath math="\begin{pmatrix} 1 & -1 & 1 \\ 2 & -2 & 1 \\ 1 & -1 & 0 \end{pmatrix} \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}" />
                <p>
                    これを解くと、連立方程式から <InlineMath math="x - y + z = 1" /> および <InlineMath math="x - y = 0" /> となり、<InlineMath math="z = 1" />, <InlineMath math="x = y" /> が得られる。<br />
                    <InlineMath math="x = y = 0" /> と選ぶと、ランク2の一般化固有ベクトルとして <InlineMath math="\boldsymbol{p}_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}" /> が見つかる。
                </p>
                <p className="mt-2 text-sm text-slate-500">
                    （ここでは <InlineMath math="x=y" /> であれば何でも良いが、最もシンプルな形を選んでいる。このベクトルが、固有ベクトルだけでは不足していた基底の残りの1本を補う。）
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">Step 5: 変換行列とジョルダン標準形の完成</h3>
                <p>
                    鎖の順番（真の固有ベクトルが先、一般化固有ベクトルが後）を守って、ベクトルを横に並べて行列 <InlineMath math="P" /> を構成する。
                </p>
                <BlockMath math="P = (\boldsymbol{v}_1, \boldsymbol{p}_2, \boldsymbol{p}_3) = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}" />
                <p>
                    そして、この基底を用いた表現行列（ジョルダン標準形）<InlineMath math="J" /> は、対角線上に <InlineMath math="1" />（1次細胞）と <InlineMath math="2" />（2次細胞）が並ぶことが鎖の関係から決まる。
                </p>
                <BlockMath math="P^{-1} A P = J = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン標準形の応用</h2>

            <ContentBox type="example" title="Example 7.4-4 （べき乗への応用）">
                <p>Example 7.4-2 の <InlineMath math="A" /> について <InlineMath math="J_2(2)^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}" /> であるから、<InlineMath math="A^n=PJ_2(2)^nP^{-1}" /> を計算して <InlineMath math="A^n=\begin{pmatrix}2^n-n2^{n-1}&n2^{n-1}\\-n2^{n-1}&2^n+n2^{n-1}\end{pmatrix}" /> を得る。<InlineMath math="n=2" /> では <InlineMath math="\begin{pmatrix}0&4\\-4&8\end{pmatrix}" /> となり、<InlineMath math="A^2=\begin{pmatrix}1&1\\-1&3\end{pmatrix}\begin{pmatrix}1&1\\-1&3\end{pmatrix}=\begin{pmatrix}0&4\\-4&8\end{pmatrix}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、ジョルダン標準形の応用を補足します。
            </p>


            <ContentBox type="remark" title="ジョルダン標準形の応用">
                <p>ジョルダン標準形は、対角化できない行列のべき乗や行列指数関数の計算に使えます。これらは、線形微分方程式系の解の構造を調べるときに現れます（詳しくは微分方程式で扱います）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ジョルダン基底の構成」を学びました。大切な点を次に整理します。次の第8章では「内積空間」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ジョルダン標準形を作るための基底（<strong>ジョルダン基底</strong>）は、真の固有ベクトルから始まる「一般化固有ベクトルの鎖」を束ねたものである（Definition 7.4-1）。</li>
                    <li>対角化できない（固有ベクトルが不足している）場合は、見つかった固有ベクトルを右辺に置いた方程式 <InlineMath math="(A - \lambda I)\boldsymbol{v}_{k} = \boldsymbol{v}_{k-1}" /> を解くことで、ランクが上位の一般化固有ベクトルを連鎖的（トップダウン）に見つけ出すことができる（Example 7.4-3）。</li>
                    <li>鎖の順番（ランクの低い方から高い方へ並べる）を厳密に守って行列 <InlineMath math="P" /> を作ることで、その上の成分に <InlineMath math="1" /> が並ぶ正確なジョルダン細胞が得られる。</li>
                    <li>一般化固有ベクトルの鎖は線形独立であり、ジョルダン標準形を使うと対角化できない行列でもべき乗を計算できる（Proposition 7.4-1、Example 7.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
