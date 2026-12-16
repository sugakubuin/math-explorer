import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SymmetricMatrixEigenvectors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、「実対称行列の固有値はすべて実数になる」ことが分かりました。<br />
                これはスペクトル定理への第一歩です。第二歩にして最大の鍵となるのが、<strong>「実対称行列が持つ固有ベクトルの幾何学的な位置関係」</strong>に関する性質です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有ベクトルの直交性</h2>

            <p>
                一般の行列では、異なる固有値に対応する固有ベクトルは「線形独立」であることしか保証されません（Chapter 6 で学習）。つまり、斜めに交わっている可能性があります。<br />
                しかし、行列が対称であるという条件を満たすとき、その固有ベクトルたちは空間の中で<strong>互いに垂直（直交）</strong>に交わることが保証されます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.2-1 （実対称行列の固有ベクトルの直交性）">
                <p>
                    <InlineMath math="A" /> を実対称行列とする。<br />
                    もし <InlineMath math="\lambda_1" /> と <InlineMath math="\lambda_2" /> が <InlineMath math="A" /> の<strong>異なる（相異なる）固有値</strong>であり、<InlineMath math="\boldsymbol{x_1}" /> と <InlineMath math="\boldsymbol{x_2}" /> がそれぞれに対応する固有ベクトルであるならば、<InlineMath math="\boldsymbol{x_1}" /> と <InlineMath math="\boldsymbol{x_2}" /> は<strong>直交</strong>する。<br />
                    すなわち、内積 <InlineMath math="\langle \boldsymbol{x_1}, \boldsymbol{x_2} \rangle = 0" /> （または <InlineMath math="\boldsymbol{x_1}^T \boldsymbol{x_2} = 0" />）が成り立つ。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                固有値の実数性に続いて、固有ベクトルの直交性を示します。自己随伴性から得られる等式を使います。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    この証明は、自己随伴作用素の性質（<InlineMath math="\langle A\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, A\boldsymbol{y} \rangle" />）を利用する典型例である。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-4">
                    <li>
                        <strong>条件の確認：</strong><br />
                        仮定より、<InlineMath math="A \boldsymbol{x_1} = \lambda_1 \boldsymbol{x_1}" /> であり、<InlineMath math="A \boldsymbol{x_2} = \lambda_2 \boldsymbol{x_2}" /> である。<br />
                        また、固有値は異なるため <InlineMath math="\lambda_1 \neq \lambda_2" /> である。<br />
                        前節の定理より、<InlineMath math="\lambda_1, \lambda_2" /> およびベクトル <InlineMath math="\boldsymbol{x_1}, \boldsymbol{x_2}" /> はすべて実数の範囲（<InlineMath math="\mathbb{R}^n" />）で考えてよい。<br />
                        また、<InlineMath math="A" /> は実対称行列なので <InlineMath math="A^T = A" /> である。
                    </li>
                    <li>
                        <strong>内積に対する2通りのアプローチ：</strong><br />
                        標準内積 <InlineMath math="\langle A\boldsymbol{x_1}, \boldsymbol{x_2} \rangle = (A\boldsymbol{x_1})^T \boldsymbol{x_2}" /> を計算する。
                    </li>
                    <li className="list-none">
                        <strong>アプローチ A（左側の <InlineMath math="A" /> を固有値に変換）：</strong><br />
                        <InlineMath math="A\boldsymbol{x_1} = \lambda_1 \boldsymbol{x_1}" /> を代入する。<br />
                        <BlockMath math="(A\boldsymbol{x_1})^T \boldsymbol{x_2} = (\lambda_1 \boldsymbol{x_1})^T \boldsymbol{x_2} = \lambda_1 (\boldsymbol{x_1}^T \boldsymbol{x_2})" />
                    </li>
                    <li className="list-none">
                        <strong>アプローチ B（<InlineMath math="A" /> を転置して右側へ移動）：</strong><br />
                        <InlineMath math="(A\boldsymbol{x_1})^T = \boldsymbol{x_1}^T A^T" /> を用いる。さらに <InlineMath math="A^T = A" /> を使う。<br />
                        <BlockMath math="(A\boldsymbol{x_1})^T \boldsymbol{x_2} = \boldsymbol{x_1}^T A^T \boldsymbol{x_2} = \boldsymbol{x_1}^T A \boldsymbol{x_2}" />
                        ここで、後ろのブロックに <InlineMath math="A\boldsymbol{x_2} = \lambda_2 \boldsymbol{x_2}" /> を代入する。<br />
                        <BlockMath math="\boldsymbol{x_1}^T (A \boldsymbol{x_2}) = \boldsymbol{x_1}^T (\lambda_2 \boldsymbol{x_2}) = \lambda_2 (\boldsymbol{x_1}^T \boldsymbol{x_2})" />
                    </li>
                    <li>
                        <strong>結果の比較と結論：</strong><br />
                        アプローチAとBは同じものを計算しているので、等式で結ぶ。<br />
                        <BlockMath math="\lambda_1 (\boldsymbol{x_1}^T \boldsymbol{x_2}) = \lambda_2 (\boldsymbol{x_1}^T \boldsymbol{x_2})" />
                        移項してくくる。
                        <BlockMath math="(\lambda_1 - \lambda_2) (\boldsymbol{x_1}^T \boldsymbol{x_2}) = 0" />
                        仮定より <InlineMath math="\lambda_1 \neq \lambda_2" /> であるため、<InlineMath math="(\lambda_1 - \lambda_2) \neq 0" /> である。<br />
                        これが <InlineMath math="0" /> になるためには、もう一方が <InlineMath math="0" /> になるしかない。
                        <BlockMath math="\boldsymbol{x_1}^T \boldsymbol{x_2} = 0 \quad \left(すなわち \langle \boldsymbol{x_1}, \boldsymbol{x_2} \rangle = 0 \right)" />
                        したがって、異なる固有値に対応する固有ベクトルは直交することが証明された。
                        
                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                固有ベクトルが実際に直交する様子を、具体例で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 11.2-1 （2次の例）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の固有ベクトル <InlineMath math="(1,1)^T" />（固有値 <InlineMath math="3" />）と <InlineMath math="(1,-1)^T" />（固有値 <InlineMath math="1" />）の内積は <InlineMath math="1\cdot 1+1\cdot(-1)=0" /> であり、直交する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-2 （3次の例）">
                <p><InlineMath math="A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}" /> の固有ベクトルは、固有値 <InlineMath math="2" /> に対し <InlineMath math="(1,0,-1)^T" />、固有値 <InlineMath math="2+\sqrt{2}" /> に対し <InlineMath math="(1,-\sqrt{2},1)^T" />、固有値 <InlineMath math="2-\sqrt{2}" /> に対し <InlineMath math="(1,\sqrt{2},1)^T" /> である（たとえば <InlineMath math="A(1,-\sqrt{2},1)^T=(2+\sqrt{2},\,-2\sqrt{2}-2,\,2+\sqrt{2})^T" /> は <InlineMath math="(2+\sqrt{2})(1,-\sqrt{2},1)^T" /> に等しい）。内積は <InlineMath math="(1,0,-1)\cdot(1,-\sqrt{2},1)=0" />、<InlineMath math="(1,0,-1)\cdot(1,\sqrt{2},1)=0" />、<InlineMath math="(1,-\sqrt{2},1)\cdot(1,\sqrt{2},1)=1-2+1=0" /> となり、互いに直交する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">重複固有値の場合</h2>

            <ContentBox type="proposition" title="Proposition 11.2-1 （重複固有値と固有空間）">
                <p>実対称行列の異なる固有空間は互いに直交し、各固有空間にはグラム＝シュミットの直交化によって正規直交基底をとれる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                固有値が重複する場合には、固有空間の中でグラム＝シュミットの直交化を行うことで、直交する基底が得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>異なる固有値 <InlineMath math="\lambda\neq\mu" /> の固有空間から <InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> をとると、Theorem 11.2-1 により <InlineMath math="\boldsymbol{x}\perp\boldsymbol{y}" /> である。各固有空間は部分空間であるから基底をもち、これにグラム＝シュミットの直交化定理（Theorem 9.2-1）を適用して同じ固有空間の中の正規直交基底が得られる。直交化で作られるベクトルは元の基底の線形結合であるから、同じ固有空間に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                重複固有値をもつ対称行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 11.2-3 （重複固有値をもつ例）">
                <p><InlineMath math="A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}" /> では <InlineMath math="W(2)=\mathrm{Span}\{(1,1,1)\}" />、<InlineMath math="W(-1)=\{x+y+z=0\}" /> であり、<InlineMath math="(1,1,1)" /> は平面 <InlineMath math="x+y+z=0" /> のすべてのベクトルと内積が <InlineMath math="0" /> なので、2つの固有空間は直交する。<InlineMath math="W(-1)" /> の基底 <InlineMath math="(1,-1,0)" />、<InlineMath math="(0,1,-1)" /> を Example 9.3-3 と同様に直交化すると、正規直交基底 <InlineMath math="(1,-1,0)/\sqrt{2}" />、<InlineMath math="(1,1,-2)/\sqrt{6}" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                重複する固有値の場合について、補足しておきます。
            </p>

            <ContentBox type="remark" title="重複する固有値の場合は？">
                <p>
                    この定理は「異なる固有値」に対する固有ベクトルが直交することを示しています。<br />
                    では、もし実対称行列 <InlineMath math="A" /> が「重解（重複する固有値）」を持っていたらどうなるでしょうか？
                </p>
                <p>
                    実は、実対称行列の場合は「重解を持つ固有値に対応する固有空間（固有ベクトルの集まり）」は、必ずその<strong>重解の数（代数的重複度）と同じ次元</strong>を持つことが証明されています（対角化可能であることの強力な保証）。<br />
                    そして、同じ固有空間の中にある固有ベクトルたちは最初から直交しているわけではありませんが、Chapter 9 で学んだ<strong>「グラム＝シュミットの直交化法」</strong>を使えば、その空間の中から互いに直交する固有ベクトル（正規直交基底）を人工的に選び出すことができるのです。<br /><br />
                    つまり、<strong>「異なる固有値のグループ間は最初から自動的に直交しており、同じ固有値のグループ内はグラム＝シュミット法で直交させることができる」</strong>ため、最終的に空間全体をカバーする<strong>直交する固有ベクトルのセット</strong>が必ず完成します。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「実対称行列の固有ベクトルの直交性」の内容を、次にまとめます。続く §11.3 では「スペクトル定理（実対称行列版）」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実対称行列の、相異なる固有値に対応する固有ベクトルは必ず互いに<strong>直交</strong>する（Theorem 11.2-1）。</li>
                    <li>この証明は、内積の反対側へ作用素を移しても変化しない（<InlineMath math="A^T = A" />）という、自己随伴作用素の特性を利用して行われる。</li>
                    <li>固有値が重複している場合でも、グラム＝シュミットの直交化法を併用することで、空間全体の完全な「直交する固有ベクトル群」を構築できる。これが次節の「直交対角化（スペクトル定理）」への直接の準備となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
