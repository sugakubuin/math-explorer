import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function NormalOperators() {
    return (
        <React.Fragment>
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
                <p>
                    自己随伴作用素（<InlineMath math="T^* = T" />）やユニタリ作用素（<InlineMath math="T^* = T^{-1}" />）は、いずれも「あるもっと広い、ひとつの性質」を持つ作用素の特別な場合です。<br />
                    その「広い性質」を持つ作用素こそが、次章で学ぶ線形代数のハイライト「スペクトル定理（ Spectral Theorem ）」の主役となる<strong>正規作用素（Normal Operator）</strong>です。
                </p>

                <hr className="my-8 border-slate-200 dark:border-slate-700" />

                <h2 className="text-2xl font-bold mt-8 mb-6">正規作用素の定義</h2>

                <p>
                    正規作用素とは「自分自身と、自分の随伴作用素とが、掛け算の順序を交換しても結果が変わらない（可換である）作用素」のことです。
                </p>

                <ContentBox type="definition" title="Definition 10.3-1 （正規作用素 / Normal Operator）">
                    <p>
                        内積空間 <InlineMath math="V" /> 上の作用素 <InlineMath math="T" /> とその随伴作用素 <InlineMath math="T^*" /> について、以下の<b>交換関係（可換性）</b>が成り立つとき、<InlineMath math="T" /> を<b>正規作用素（Normal Operator）</b>と呼ぶ。
                    </p>
                    <BlockMath math="T T^* = T^* T" />
                </ContentBox>

            <ContentBox type="example" title="Example 10.3-1 （正規だが自己随伴でもユニタリでもない例）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}" /> では <InlineMath math="AA^T=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I" />、<InlineMath math="A^TA=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I" /> であるから <InlineMath math="A" /> は正規である。一方 <InlineMath math="A^T\neq A" /> であり、<InlineMath math="A^TA=2I\neq I" /> であるから、自己随伴でもユニタリでもない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-2 （正規でない例）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> では <InlineMath math="AA^T=\begin{pmatrix}2&1\\1&1\end{pmatrix}" />、<InlineMath math="A^TA=\begin{pmatrix}1&1\\1&2\end{pmatrix}" /> となり一致しないので、正規でない。</p>
            </ContentBox>


                <hr className="my-8 border-slate-200 dark:border-slate-700" />

                <h2 className="text-2xl font-bold mt-8 mb-6">包含関係と性質</h2>

            <ContentBox type="proposition" title="Proposition 10.3-1 （正規作用素の包含関係）">
                <p>自己随伴作用素、歪自己随伴作用素、ユニタリ作用素はすべて正規作用素である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                自己随伴、歪自己随伴、ユニタリのいずれの作用素も正規作用素であることを、定義から確認します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^*=T" /> のとき <InlineMath math="TT^*=T^2=T^*T" /> である。<InlineMath math="T^*=-T" /> のとき <InlineMath math="TT^*=-T^2=T^*T" /> である。<InlineMath math="T^*=T^{-1}" /> のとき <InlineMath math="TT^*=I=T^*T" /> である。いずれも <InlineMath math="TT^*=T^*T" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正規性は、ノルムを使った別の形でも特徴づけられます。
            </p>


            <ContentBox type="proposition" title="Proposition 10.3-2 （正規作用素の特徴づけ）">
                <p><InlineMath math="T" /> が正規であることは、すべての <InlineMath math="\boldsymbol{x}" /> で <InlineMath math="\|T\boldsymbol{x}\|=\|T^*\boldsymbol{x}\|" /> が成り立つことと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="T^*T" /> と <InlineMath math="TT^*" /> の違いを、ノルムの等式に翻訳して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|T\boldsymbol{x}\|^2=\langle T^*T\boldsymbol{x},\boldsymbol{x}\rangle" />、<InlineMath math="\|T^*\boldsymbol{x}\|^2=\langle TT^*\boldsymbol{x},\boldsymbol{x}\rangle" /> である。<InlineMath math="T" /> が正規なら両者は等しい。逆に両者が等しいとき、<InlineMath math="S=T^*T-TT^*" /> は自己随伴で <InlineMath math="\langle S\boldsymbol{x},\boldsymbol{x}\rangle=0" /> がすべての <InlineMath math="\boldsymbol{x}" /> で成り立つ。<InlineMath math="\langle S(\boldsymbol{x}+\boldsymbol{y}),\boldsymbol{x}+\boldsymbol{y}\rangle=0" /> を展開し、<InlineMath math="S" /> の自己随伴性を用いると <InlineMath math="\mathrm{Re}\langle S\boldsymbol{x},\boldsymbol{y}\rangle=0" /> を得る。複素空間では <InlineMath math="\boldsymbol{y}" /> を <InlineMath math="i\boldsymbol{y}" /> に替えて虚部も <InlineMath math="0" /> となる。したがって <InlineMath math="\langle S\boldsymbol{x},\boldsymbol{y}\rangle=0" /> がすべての <InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> で成り立ち、<InlineMath math="S=O" /> すなわち <InlineMath math="T^*T=TT^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムの等式を、Example 10.3-1 の行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 10.3-3 （ノルムの確認）">
                <p>Example 10.3-1 の <InlineMath math="A" /> と <InlineMath math="\boldsymbol{x}=(1,0)^T" /> では、<InlineMath math="A\boldsymbol{x}=(1,-1)^T" /> より <InlineMath math="\|A\boldsymbol{x}\|=\sqrt{2}" /> であり、<InlineMath math="A^T\boldsymbol{x}=(1,1)^T" /> より <InlineMath math="\|A^T\boldsymbol{x}\|=\sqrt{2}" /> となって一致する。</p>
            </ContentBox>

                <p>
                    「掛け算の順序を交換してもよい」だけの性質がなぜそれほど重要なのでしょうか。<br />
                    それは、正規作用素が<strong>「ユニタリ行列（直交行列）によって対角化可能である」ための必要十分条件</strong>になっているからです。
                </p>

                <ContentBox type="remark" title="予告：正規行列の対角化可能性（スペクトル定理）">
                    <p>
                        Chapter 11 以降で証明する最も重要な定理の一つ（スペクトル定理）は、次のように述べています。
                    </p>
                    <blockquote className="border-l-4 border-slate-300 dark:border-slate-500 pl-4 italic text-slate-700 dark:text-slate-300">
                        「複素行列 <InlineMath math="A" /> がユニタリ行列 <InlineMath math="U" /> によって対角化可能である（すなわちある対角行列 <InlineMath math="D" /> に対して <InlineMath math="U^{-1}AU = D" /> となる）ことの<strong>必要十分条件</strong>は、行列 <InlineMath math="A" /> が正規行列（<InlineMath math="AA^* = A^*A" />）であることである。」
                    </blockquote>
                    <p>
                        つまり、どんなに複雑に見える変換であっても、「正規作用素」であるとさえ分かれば、適切な「正規直交基底」を選ぶことで、その変換を単なる「各成分への独立した定数倍（対角化）」として極めてシンプルに表現できることが約束されています。<br />
                        そして、対称行列（自己随伴）や直交行列（ユニタリ）はみな正規作用素の仲間であるため、直交対角化が可能であることが後ほど示されます。
                    </p>
                </ContentBox>

                <p>
                    本章で構築した「随伴作用素・直交（ユニタリ）作用素・正規作用素」の概念を道具として、次章からはいよいよ「どんな行列が、どのようにして対角行列へと分解（直交対角化）されるのか」という、このコース最大の山場へと進んでいきます。
                </p>

                {/* まとめ */}
                <ContentBox type="note" title="§10.3 のまとめ">
                    <ul className="list-disc list-inside space-y-1">
                        <li>作用素 <InlineMath math="T" /> とその随伴 <InlineMath math="T^*" /> が可換（<InlineMath math="T T^* = T^* T" />）であるとき、<InlineMath math="T" /> を<strong>正規作用素（Normal Operator）</strong>または<strong>正規行列（Normal Matrix）</strong>と呼ぶ（Definition 10.3-1）。</li>
                        <li>自己随伴・歪自己随伴・ユニタリ作用素はすべて正規作用素の特殊なケース（部分集合）である。</li>
                        <li>正規作用素であることは、「ユニタリ対角化可能である（ユニタリ行列で対角行列に変形できる）」ための必要十分条件であり、これは線形代数における究極の目標の一つ（スペクトル定理）へと直結している。</li>
                    </ul>
                </ContentBox>
            </div>
        </React.Fragment>
    );
}
